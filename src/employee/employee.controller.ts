import {
  Controller,
  Patch,
  Body,
  UseGuards,
  UploadedFiles,
  UseInterceptors,
  Get,
  Delete,
  Param,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { EmployeeService } from './employee.service';
import { AuthGuard } from 'src/auth/auth.guard';
import { UpdateVerificationDto } from './dto/emplyee.dto';
import { GetUser } from 'src/auth/get-user.decorator';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { RolesGuard } from 'src/auth/roles.guard';
import { Role } from 'src/roles.decorator';

@Controller('employee')
@UseGuards(AuthGuard, RolesGuard) // Ensure user is authenticated
export class EmployeeController {
  constructor(private readonly employeeService: EmployeeService) {}

  @Patch('update-verification')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'utilityBill', maxCount: 1 },
        { name: 'doc1', maxCount: 1 },
        { name: 'doc2', maxCount: 1 },
        { name: 'doc3', maxCount: 1 },
      ],
      {
        storage: diskStorage({
          destination: './uploads/verification-docs', // ✅ Directory for uploads
          filename: (req, file, cb) => {
            const fileExtName = extname(file.originalname);
            const fileName = `${Date.now()}-${Math.random()
              .toString(36)
              .substring(7)}${fileExtName}`;
            cb(null, fileName);
          },
        }),
      },
    ),
  )
  updateVerification(
    @GetUser('sub') employeeId: string,
    @UploadedFiles()
    files: {
      utilityBill?: Express.Multer.File[];
      doc1?: Express.Multer.File[];
      doc2?: Express.Multer.File[];
      doc3?: Express.Multer.File[];
    },
    @Body() dto: UpdateVerificationDto,
  ) {
    // console.log('Uploaded Files:', files); // ✅ Debugging

    // Map uploaded files to DTO fields
    if (files.utilityBill) dto.utilityBill = files.utilityBill[0]?.path;
    if (files.doc1) dto.doc1 = files.doc1[0]?.path;
    if (files.doc2) dto.doc2 = files.doc2[0]?.path;
    if (files.doc3) dto.doc3 = files.doc3[0]?.path;

    return this.employeeService.updateVerification(employeeId, dto);
  }

  // Get all employees under an employer
  @Get()
  @Role('EMPLOYER')
  getEmployees(@GetUser('sub') employerId: string) {
    return this.employeeService.getEmployees(employerId);
  }

  //  Terminate an employee
  @Delete(':employeeId/terminate')
  @Role('EMPLOYER')
  terminateEmployee(
    @GetUser('sub') employerId: string,
    @Param('employeeId') employeeId: string,
  ) {
    return this.employeeService.terminateEmployee(employerId, employeeId);
  }
}
