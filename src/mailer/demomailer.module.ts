import { Module } from '@nestjs/common';
import { DemoMailerService } from 'src/demo-request/mailer-demo.service';

@Module({
  providers: [DemoMailerService],
  exports: [DemoMailerService],
})
export class MailerModule {}
