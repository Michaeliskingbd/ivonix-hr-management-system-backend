import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDemoDto } from './demo.dto';

@Injectable()
export class DemoService {
  constructor(private prisma: PrismaService) {}

  async requestDemo(dto: CreateDemoDto) {
    const demoMsg = this.prisma.demoRequest.create({
      data: { ...dto },
    });
    return demoMsg;
  }

  async getAllRequests() {
    return this.prisma.demoRequest.findMany({ orderBy: { createdAt: 'desc' } });
  }
}
