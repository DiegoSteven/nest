import { IsString, IsBoolean, IsOptional } from 'class-validator';

// DTO (Data Transfer Object) para las tareas

// Modelo de tarea (sin decoradores)
export class Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
}

// DTO para crear una nueva tarea
export class CreateTaskDto {
  @IsString()
  title: string;
  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsBoolean()
  completed?: boolean;
}

// DTO para actualizar una tarea completa
export class UpdateTaskDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsBoolean()
  completed: boolean;
}

// DTO para actualizar parcialmente una tarea
export class PartialTaskDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsBoolean()
  completed?: boolean;
}
