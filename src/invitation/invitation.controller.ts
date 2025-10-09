import {
  Controller,
  Post,
  Body,
  Query,
  Req,
  UseGuards,
  Get,
} from '@nestjs/common';
import { InvitationService } from './invitation.service';
import { SendInvitationDto } from './dto/invite.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('invitations')
export class InvitationController {
  constructor(private readonly invitationService: InvitationService) {}
  @UseGuards(AuthGuard('jwt'))
  @Post('send')
  async sendInvitation(@Body() dto: SendInvitationDto, @Req() req) {
    const employerId = req.user.id;
    return this.invitationService.sendInvitation(dto, employerId);
  }

  @Get('accept')
  async acceptInvitation(@Query('token') token: string) {
    return this.invitationService.acceptInvitation(token);
  }
}
