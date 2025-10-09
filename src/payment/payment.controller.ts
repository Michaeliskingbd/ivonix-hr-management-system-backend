import {
  Controller,
  Post,
  Patch,
  Body,
  Get,
  Param,
  Query,
  UseGuards,
  BadRequestException,
} from '@nestjs/common';
import { PaymentService } from './payment.service';
import { AuthGuard } from 'src/auth/auth.guard';
import { GetUser } from 'src/auth/get-user.decorator';
import { PaystackService } from 'src/paystack/paystack.service';

@Controller('payments')
@UseGuards(AuthGuard)
export class PaymentController {
  constructor(
    private readonly paymentService: PaymentService,
    private readonly paystackService: PaystackService,
  ) {}

  @Post('fund')
  async fundBalance(
    @GetUser('sub') employerId: string,
    @Body() body: { amount: number },
  ) {
    return this.paystackService.initiatePayment(employerId, body.amount);
  }

  @Get('verify')
  async verifyPayment(
    @Query('reference') reference: string,
    @Query('employerId') employerId: string,
  ) {
    const response = await this.paystackService.verifyPayment(reference);
    const payment = response.data;

    if (payment.status === 'success') {
      return this.paymentService.addBalance(employerId, payment.amount / 100);
    } else {
      throw new BadRequestException('Payment not successful');
    }
  }

  // @Patch(':id/approve')
  // async approvePayment(
  //   @Param('id') paymentId: string,
  //   @GetUser('sub') employerId: string,
  // ) {
  //   return this.paymentService.approvePayment(paymentId, employerId);
  // }

  // @Patch(':id/decline')
  // async declinePayment(
  //   @Param('id') paymentId: string,
  //   @GetUser('sub') employerId: string,
  //   @Body('reason') reason: string,
  // ) {
  //   return this.paymentService.declinePayment(paymentId, employerId, reason);
  // }
}
