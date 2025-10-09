import { BadRequestException, Injectable } from '@nestjs/common';
import axios from 'axios';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class PaystackService {
  private paystackSecret = process.env.PAYSTACK_SECRET;

  constructor(private prisma: PrismaService) {}

  async initiatePayment(employerId: string, amount: number) {
    // fetching employer with related user
    const employer = await this.prisma.user.findUnique({
      where: { id: employerId },
      include: { employer: true },
    });

    if (!employer) {
      throw new BadRequestException('Employer email not found');
    }

    const response = await axios.post(
      'https://api.paystack.co/transaction/initialize',
      {
        email: employer.email,
        amount: amount * 100,
        callback_url: `http://localhost:3000/payments/verify?employerId=${employerId}`,
      },
      {
        headers: {
          Authorization: `Bearer ${this.paystackSecret}`,
        },
      },
    );

    return response.data;
  }

  async verifyPayment(reference: string) {
    console.log('Verifying payment for reference:', reference); // debugging

    try {
      const response = await axios.get(
        `https://api.paystack.co/transaction/verify/${reference}`,
        {
          headers: {
            Authorization: `Bearer ${this.paystackSecret}`, // secret key
            'Content-Type': 'application/json',
          },
        },
      );

      console.log('Paystack response:', response.data); // Debugging

      if (!response.data.status) {
        throw new BadRequestException('Payment verification failed');
      }

      return response.data;
    } catch (error) {
      console.error(
        'Error verifying payment:',
        error.response?.data || error.message,
      );
      throw new BadRequestException('Payment verification failed');
    }
  }
}
