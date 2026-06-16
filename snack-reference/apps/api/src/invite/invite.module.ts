import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { SuperAdminGuard } from '../auth/super-admin.guard';
import { MailModule } from '../mail/mail.module';
import { InviteController } from './invite.controller';
import { InviteService } from './invite.service';

@Module({
  imports: [AuthModule, MailModule],
  controllers: [InviteController],
  providers: [InviteService, SuperAdminGuard],
})
export class InviteModule {}
