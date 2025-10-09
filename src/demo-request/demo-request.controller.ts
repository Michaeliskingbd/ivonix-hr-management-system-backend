import { Body, Controller, Get, Post } from '@nestjs/common';
import { DemoService } from './demo-request.service';
import { CreateDemoDto } from './demo.dto';

@Controller('demo')
export class DemoController {
  constructor(private readonly demoService: DemoService) {}

  @Post('request')
  async requestDemo(@Body() dto: CreateDemoDto) {
    return this.demoService.requestDemo(dto);
  }

  @Get('all') // (Optional) Only for admin dashboard
  async getAll() {
    return this.demoService.getAllRequests();
  }
}
