import { IsEmail } from 'class-validator';

export class SendInvitationDto {
  @IsEmail()
  email: string;
  name: string;
  position: string;
  workPeriod: string;
  companyName: string;
  companyLogo: string;
  supervisorName: string;
  leaves: number;
  benefits: string;
  wages: number;
  balance: number;
  roleDesignation: string;
}
