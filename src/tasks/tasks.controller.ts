import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { Task, CreateTaskDto, UpdateTaskDto, PartialTaskDto } from './task.dto';

@Controller('/tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  getAllTasks(): Task[] {
    return this.tasksService.getTask();
  }

  @Post()
  createTask(@Body() createTaskDto: CreateTaskDto): Task {
    return this.tasksService.createTask(createTaskDto);
  }

  @Put(':id')
  updateTask(
    @Param('id') id: string,
    @Body() updateTaskDto: UpdateTaskDto,
  ): Task | null {
    return this.tasksService.updateTask(Number(id), updateTaskDto);
  }

  @Delete(':id')
  deleteTask(@Param('id') id: string): boolean {
    return this.tasksService.deleteTask(Number(id));
  }

  @Patch(':id')
  patchTask(
    @Param('id') id: string,
    @Body() partialTaskDto: PartialTaskDto,
  ): Task | null {
    return this.tasksService.patchTask(Number(id), partialTaskDto);
  }
}
