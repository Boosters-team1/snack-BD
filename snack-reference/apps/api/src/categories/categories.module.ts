import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { SuperAdminGuard } from '../auth/super-admin.guard';
import { CategoriesAdminController } from './categories-admin.controller';
import { CategoriesAdminService } from './categories-admin.service';

@Module({
  imports: [AuthModule],
  controllers: [CategoriesAdminController],
  providers: [CategoriesAdminService, SuperAdminGuard],
})
export class CategoriesModule {}
