import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { ProjectService } from './project.service';

import { CreateProjectDto, UpdateProgressDto } from './dto/project.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import { GetUser } from 'src/auth/get-user.decorator';

@Controller('projects')
@UseGuards(AuthGuard)
export class ProjectController {
  constructor(private projectService: ProjectService) {}

  // 1️⃣ Employer creates a project
  @Post('create')
  createProject(
    @Body() dto: CreateProjectDto,
    @GetUser('sub') employerId: string,
  ) {
    console.log('Extracted Employer ID:', employerId); // ✅ Debugging
    return this.projectService.createProject(dto, employerId);
  }

  // 2️⃣ Get all projects assigned to a user
  @Get()
  getProjects(@GetUser('sub') userId: string) {
    return this.projectService.getProjects(userId);
  }

  // 3️⃣ Employee updates progress
  @Patch(':sub/progress')
  updateProgress(
    @Param('sub') projectId: string,
    @Body() dto: UpdateProgressDto,
    @GetUser('sub') employeeId: string,
  ) {
    return this.projectService.updateProgress(projectId, dto, employeeId);
  }

  // 4️⃣ Employee marks project as completed
  @Patch(':sub/complete')
  markCompleted(
    @Param('sub') projectId: string,
    @GetUser('sub') employeeId: string,
  ) {
    return this.projectService.markCompleted(projectId, employeeId);
  }
}
