import { IsEmail, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateDemoDto {
  @IsNotEmpty()
  fullName: string;

  @IsNotEmpty()
  company: string;

  @IsEmail()
  email: string;

  @IsNotEmpty()
  phone: string;

  @IsOptional()
  message?: string;
}
