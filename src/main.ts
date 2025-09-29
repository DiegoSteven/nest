import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Configurar ValidationPipe globalmente
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Solo permite propiedades definidas en el DTO
      forbidNonWhitelisted: true, // Rechaza propiedades no definidas
      transform: true, // Transforma los datos automáticamente
    }),
  );

  // Configurar Swagger
  const config = new DocumentBuilder()
    .setTitle('My First App API')
    .setDescription('API para gestionar usuarios y tareas')
    .setVersion('1.0')
    .addTag('users', 'Operaciones de usuarios')
    .addTag('tasks', 'Operaciones de tareas')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  app.enableCors();

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
