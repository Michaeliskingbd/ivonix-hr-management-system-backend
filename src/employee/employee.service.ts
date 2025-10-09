import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { UpdateVerificationDto } from './dto/emplyee.dto';

@Injectable()
export class EmployeeService {
  constructor(private prisma: PrismaService) {}

  async updateVerification(employeeId: string, dto: UpdateVerificationDto) {
    // Check if employee exists
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
    });

    if (!employee) {
      throw new NotFoundException('Employee not found');
    }

    return this.prisma.employee.update({
      where: { id: employeeId },
      data: { ...dto },
    });
  }

  //  Fetch all employees under an employer
  async getEmployees(userId: string) {
    const employer = await this.prisma.employer.findUnique({
      where: { userId }, // Find the employer tied to this user
    });

    if (!employer) {
      throw new NotFoundException('Employer not found');
    }

    return this.prisma.employee.findMany({
      where: { employerId: employer.id }, // Now use actual employer ID
    });
  }

  //  Terminate an employee
  async terminateEmployee(employerId: string, employeeId: string) {
    // Check if employee exists
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
    });

    if (!employee) throw new NotFoundException('Employee not found');

    // Ensure the employer is only terminating their own employees
    if (employee.employerId !== employerId) {
      throw new ForbiddenException('You can only terminate your own employees');
    }

    // Mark employee as inactive (or remove employerId)
    return this.prisma.employee.update({
      where: { id: employeeId },
      data: { isActive: false }, // Removes from the employer's company
    });
  }
}
