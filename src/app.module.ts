import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';
import { PrismaService } from './prisma/prisma.service';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { MailerModule, MailerService } from '@nestjs-modules/mailer';
import { InvitationModule } from './invitation/invitation.module';
import { ProjectService } from './project/project.service';
import { ProjectController } from './project/project.controller';
import { ProjectModule } from './project/project.module';
import { EmployeeService } from './employee/employee.service';
import { EmployeeModule } from './employee/employee.module';
import { EmployeeController } from './employee/employee.controller';
import { PaymentService } from './payment/payment.service';
import { PaymentController } from './payment/payment.controller';
import { PaymentModule } from './payment/payment.module';
import { PaystackService } from './paystack/paystack.service';
import { EmployerService } from './employer/employer.service';
import { EmployerController } from './employer/employer.controller';
import { EmployerModule } from './employer/employer.module';
import { AdminController } from './admin/admin.controller';

import { DemoController } from './demo-request/demo-request.controller';
import { DemoService } from './demo-request/demo-request.service';
import { DemoModule } from './demo-request/demo-request.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    AuthModule,
    PrismaModule,
    JwtModule,

    MailerModule.forRoot({
      transport: {
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER, // Your email
          pass: process.env.EMAIL_PASS, // App password
        },
      },
    }),

    InvitationModule,

    ProjectModule,

    EmployeeModule,

    PaymentModule,

    EmployerModule,

    DemoModule,
  ],

  controllers: [
    AppController,
    AuthController,
    ProjectController,
    EmployeeController,
    PaymentController,
    EmployerController,
    AdminController,
    DemoController,
  ],
  providers: [
    AppService,
    AuthService,
    PrismaService,
    ProjectService,
    EmployeeService,
    PaymentService,
    PaystackService,
    EmployerService,
    DemoService,
  ],
})
export class AppModule {}
