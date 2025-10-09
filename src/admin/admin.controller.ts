import { Controller, Patch, Param, Body, UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.guard';
import { PaymentService } from 'src/payment/payment.service';

@Controller('admin')
@UseGuards(AuthGuard)
export class AdminController {
  constructor(private readonly paymentService: PaymentService) {}

  // // @Patch('payments/:id/review')
  // // async reviewPayment(
  // //   @Param('id') paymentId: string,
  // //   adminId: string,
  // //   @Body('decision') decision: 'approved' | 'declined',
  // // ) {
  // //   return this.paymentService.reviewDeclinedPayment(
  // //     paymentId,
  // //     decision,
  // //     adminId,
  // //   );
  // }
}
