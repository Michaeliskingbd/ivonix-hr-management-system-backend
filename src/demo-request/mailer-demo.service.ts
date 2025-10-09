// src/mailer/mailer.service.ts
import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class DemoMailerService {
  private transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  async sendDemoRequestNotification(data: {
    name: string;
    email: string;
    company: string;
    message: string;
  }) {
    const mailOptions = {
      from: '"HRM Demo" <your-email@gmail.com>',
      to: 'your-email@gmail.com',
      subject: 'New Demo Request',
      text: `Name: ${data.name}
Email: ${data.email}
Company: ${data.company}
Message: ${data.message}`,
    };

    await this.transporter.sendMail(mailOptions);
  }
}
