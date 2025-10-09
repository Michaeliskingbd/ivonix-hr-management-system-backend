import { IsString, IsOptional } from 'class-validator';

export class CreateProjectDto {
  @IsString()
  name: string;

  @IsString()
  details: string;

  @IsString()
  timeInterval: string;

  @IsOptional()
  @IsString()
  employeeId?: string; // Optional because the employer might assign later
}

export class UpdateProgressDto {
  @IsString()
  progress: string;
}
