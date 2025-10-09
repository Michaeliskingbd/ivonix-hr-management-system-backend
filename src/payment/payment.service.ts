import {
  Injectable,
  NotFoundException,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class PaymentService {
  constructor(private prisma: PrismaService) {}

  async addBalance(employerId: string, amount: number) {
    return this.prisma.employer.update({
      where: { id: employerId },
      data: { balance: { increment: amount } },
    });
  }

  async approvePayment(paymentId: string, employerId: string) {
    const payment = await this.prisma.payment.findUnique({
      where: { id: paymentId },
    });
    if (!payment) throw new NotFoundException('Payment not found');

    if (payment.employerId !== employerId) throw new UnauthorizedException();

    const now = new Date();
    const paymentTime = new Date(payment.createdAt);
    paymentTime.setHours(17, 0, 0); // COB = 5 PM
    const approvalDeadline = new Date(paymentTime.getTime() + 60 * 60 * 1000);

    if (now > approvalDeadline) {
      throw new BadRequestException('Approval window has expired');
    }

    return this.prisma.payment.update({
      where: { id: paymentId },
      data: { status: 'approved' },
    });
  }

  // async declinePayment(paymentId: string, employerId: string, reason: string) {
  //   return this.prisma.payment.update({
  //     where: { id: paymentId },
  //     data: { status: 'declined', declineReason: reason },
  //   });
  // }
  // async reviewDeclinedPayment(
  //   paymentId: string,
  //   decision: 'approved' | 'declined',
  //   adminId: string,
  // ) {
  //   return this.prisma.payment.update({
  //     where: { id: paymentId },
  //     data: { status: decision },
  //   });
  // }
}
