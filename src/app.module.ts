import { Module } from '@nestjs/common';
import { TasksModule } from './tasks/tasks.module';
import { AuthModule } from './auth/auth.module';
import { ProjectsModule } from './projects/projects.module';
import { UserModule } from './user/user.module';
import { HelloController } from './hello/hello.controller';
import { PaymentsModule } from './payments/payments.module';
//nest generate --help
@Module({
  imports: [TasksModule, AuthModule, UserModule, ProjectsModule, PaymentsModule],
  controllers: [HelloController],
})
export class AppModule {}
