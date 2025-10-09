import { IsOptional, IsString, IsPhoneNumber } from 'class-validator';

export class UpdateVerificationDto {
  @IsOptional()
  @IsString()
  nin?: string;

  @IsOptional()
  @IsString()
  utilityBill?: string; // URL or path to uploaded file

  @IsOptional()
  @IsString()
  doc1?: string;

  @IsOptional()
  @IsString()
  doc2?: string;

  @IsOptional()
  @IsString()
  doc3?: string;

  @IsOptional()
  @IsPhoneNumber('NG') // Nigeria phone validation
  phoneNumber?: string;

  @IsOptional()
  @IsString()
  bankAccount?: string;

  @IsOptional()
  @IsString()
  bankName?: string;

  @IsOptional()
  @IsString()
  bankBranch?: string;

  @IsOptional()
  @IsString()
  bankCode?: string;

  
  @IsOptional()
  @IsString()
  employerid: string;
}
