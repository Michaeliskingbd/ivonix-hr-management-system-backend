import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { MailerService } from '@nestjs-modules/mailer';
import * as crypto from 'crypto';
import { SendInvitationDto } from './dto/invite.dto';
import * as argon from 'argon2';
import * as fs from 'fs';
import * as PDFDocument from 'pdfkit';
import { join } from 'path';

@Injectable()
export class InvitationService {
  constructor(
    private prisma: PrismaService,
    private mailerService: MailerService,
  ) {}

  async sendInvitation(dto: SendInvitationDto, employerId: string) {
    // Check if user already exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (existingUser) {
      throw new BadRequestException('User already exists');
    }

    // Generate a unique token
    const token = crypto.randomBytes(32).toString('hex');

    // Set expiration (e.g., 7 days from now)
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    // Save the invitation in the database
    await this.prisma.invitation.create({
      data: {
        email: dto.email,
        name: dto.name,
        employerId,
        token,
        expiresAt,
        workPeriod: dto.workPeriod,
        companyName: dto.companyName,
        companyLogo: dto.companyLogo,
        supervisorName: dto.supervisorName,
        leaves: dto.leaves,
        benefits: dto.benefits,
        wages: dto.wages,
        wagesPerDay: dto.wages / 30,
        balance: dto.balance,
        roleDesignation: dto.roleDesignation,
      },
    });

    //  Generate PDF Employment Letter
    const pdfPath = join(__dirname, `../../employment_letter_${dto.email}.pdf`);
    const doc = new PDFDocument();
    const pdfStream = fs.createWriteStream(pdfPath);

    doc.pipe(pdfStream);
    doc.fontSize(20).text('Employment Offer Letter', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`Dear ${dto.name},`);
    doc.moveDown();
    doc.text(
      `We are pleased to offer you the position of ${dto.roleDesignation} at ${dto.companyName}.`,
    );
    doc.text(`Your supervisor will be ${dto.supervisorName}.`);
    doc.moveDown();
    doc.text(`Salary: $${dto.wages}`);
    doc.text(`Work Period: ${dto.workPeriod}`);
    doc.text(`Leaves: ${dto.leaves} days per year`);
    doc.text(`Benefits: ${dto.benefits}`);
    doc.text(`Starting Balance: $${dto.balance}`);
    doc.moveDown();
    doc.text(`Please accept the invitation and sign into your account.`);
    doc.end();

    // Send an email with the invitation link
    await new Promise((resolve, reject) => {
      pdfStream.on('finish', async () => {
        try {
          await this.mailerService.sendMail({
            to: dto.email,
            subject: 'You have been invited!',
            html: `
              <p>You have been invited to join <strong>${dto.companyName}</strong>.</p>
              <p>Role: ${dto.roleDesignation}</p>
              <p>Wages: ${dto.wages}</p>
              <p>Click <a href="http://localhost:3000/invitations/accept?token=${token}">here</a> to accept the invitation.</p>
            `,
            attachments: [
              {
                filename: `Employment_Letter_${dto.email}.pdf`,
                path: pdfPath,
                contentType: 'application/pdf',
              },
            ],
          });

          fs.unlinkSync(pdfPath);
          resolve(true);
        } catch (error) {
          reject(error);
        }
      });
    });

    return { message: 'Invitation sent successfully with employment letter.' };
  }

  async acceptInvitation(token: string) {
    // 1️⃣ Find the invitation by token
    const invitation = await this.prisma.invitation.findUnique({
      where: { token },
    });

    if (!invitation) {
      throw new NotFoundException('Invalid or expired invitation');
    }

    // 2️⃣ Check if the user exists
    let user = await this.prisma.user.findUnique({
      where: { email: invitation.email },
    });

    // 3️⃣ If user does not exist, create a new one
    if (!user) {
      const tempPassword = crypto.randomBytes(8).toString('hex'); // Generate temp password
      const hashedPassword = await argon.hash(tempPassword); // Hash it

      user = await this.prisma.user.create({
        data: {
          fullName: invitation.email.split('@')[0], // Use email prefix as a placeholder
          email: invitation.email,
          password: hashedPassword,
          role: 'EMPLOYEE',
          isVerified: false,
        },
      });

      // Send email with temp password
      await this.mailerService.sendMail({
        to: invitation.email,
        subject: 'Your Account is Created!',
        html: `<p>Your account has been created. Temporary password: <strong>${tempPassword}</strong></p>
               <p>Please log in and update your password.</p>`,
      });
    }

    // 4️⃣ Update the user's role (if not already EMPLOYEE)
    if (user.role !== 'EMPLOYEE') {
      await this.prisma.user.update({
        where: { id: user.id },
        data: { role: 'EMPLOYEE' },
      });
    }

    const employer = await this.prisma.employer.findUnique({
      where: { userId: invitation.employerId },
    });

    if (!employer) {
      throw new NotFoundException('Employer not found');
    }

    //  create Employee record
    await this.prisma.employee.create({
      data: {
        id: user.id,
        employerId: employer.id,
        userId: user.id,
        name: invitation.name,
        email: invitation.email,
        position: invitation.roleDesignation,
        workPeriod: invitation.workPeriod,
        companyName: invitation.companyName,
        supervisorName: invitation.supervisorName,
        leaves: invitation.leaves,
        benefits: invitation.benefits,
        wages: invitation.wages,
        wagesPerDay: invitation.wagesPerDay,
        balance: invitation.balance,
        roleDesignation: invitation.roleDesignation,
      },
    });

    // 6️⃣ Delete the invitation (no longer needed)
    await this.prisma.invitation.delete({
      where: { token },
    });

    return { message: 'Invitation accepted successfully. You can now log in.' };
  }
}
