import { Injectable } from '@nestjs/common';
import { Task, CreateTaskDto, UpdateTaskDto, PartialTaskDto } from './task.dto';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];

  getTask(): Task[] {
    return this.tasks;
  }

  createTask(createTaskDto: CreateTaskDto): Task {
    const newTask: Task = {
      id: this.generateId(),
      title: createTaskDto.title,
      description: createTaskDto.description,
      completed: createTaskDto.completed ?? false,
      createdAt: new Date(),
    };
    console.log(newTask);
    this.tasks.push(newTask);
    return newTask;
  }

  private generateId(): number {
    return this.tasks.length > 0
      ? Math.max(...this.tasks.map((task) => task.id)) + 1
      : 1;
  }

  updateTask(id: number, updateTaskDto: UpdateTaskDto): Task | null {
    const taskIndex = this.tasks.findIndex((task) => task.id === id);
    if (taskIndex !== -1) {
      this.tasks[taskIndex] = {
        ...this.tasks[taskIndex],
        ...updateTaskDto,
        id,
      };
      return this.tasks[taskIndex];
    }
    return null;
  }

  deleteTask(id: number): boolean {
    const taskIndex = this.tasks.findIndex((task) => task.id === id);
    if (taskIndex !== -1) {
      this.tasks.splice(taskIndex, 1);
      return true;
    }
    return false;
  }

  patchTask(id: number, partialTaskDto: PartialTaskDto): Task | null {
    const taskIndex = this.tasks.findIndex((task) => task.id === id);
    if (taskIndex !== -1) {
      this.tasks[taskIndex] = {
        ...this.tasks[taskIndex],
        ...partialTaskDto,
        id,
      };
      return this.tasks[taskIndex];
    }
    return null;
  }
}
