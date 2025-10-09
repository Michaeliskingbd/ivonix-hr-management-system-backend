import { Module } from '@nestjs/common';
import { DemoService } from './demo-request.service';
import { DemoController } from './demo-request.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [DemoController],
  providers: [DemoService],
})
export class DemoModule {}
