import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateProjectDto, UpdateProgressDto } from './dto/project.dto';

@Injectable()
export class ProjectService {
  constructor(private prisma: PrismaService) {}

  // 1️⃣ Create Project (Employer only)
  async createProject(dto: CreateProjectDto, employerId: string) {
    return this.prisma.project.create({
      data: {
        name: dto.name,
        details: dto.details,
        timeInterval: dto.timeInterval,
        employerId,
        employeeId: dto.employeeId,
      },
    });
  }

  // 2️⃣ Get Projects (Employer or Employee)
  async getProjects(userId: string) {
    return this.prisma.project.findMany({
      where: {
        OR: [{ employerId: userId }, { employeeId: userId }],
      },
    });
  }

  // 3️⃣ Update Progress (Employee only)
  async updateProgress(
    projectId: string,
    dto: UpdateProgressDto,
    employeeId: string,
  ) {
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!project || project.employeeId !== employeeId) {
      throw new NotFoundException('Project not found or not assigned to you');
    }

    return this.prisma.project.update({
      where: { id: projectId },
      data: { progress: dto.progress },
    });
  }

  // 4️⃣ Mark Project as Completed (Employee only)
  async markCompleted(projectId: string, employeeId: string) {
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!project || project.employeeId !== employeeId) {
      throw new NotFoundException('Project not found or not assigned to you');
    }

    return this.prisma.project.update({
      where: { id: projectId },
      data: { completed: true },
    });
  }
}
