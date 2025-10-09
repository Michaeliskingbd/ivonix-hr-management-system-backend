import { Module } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { PaymentController } from './payment.controller';
import { PrismaService } from 'src/prisma/prisma.service';
import { JwtModule } from '@nestjs/jwt';
import { PaystackService } from 'src/paystack/paystack.service';

@Module({
  imports: [JwtModule],
  providers: [PaymentService, PrismaService, PaystackService],
  controllers: [PaymentController],
})
export class PaymentModule {}
