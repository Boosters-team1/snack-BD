import { Body, Controller, Delete, Get, Param, Patch, Query, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { JwtCookieGuard } from '../auth/jwt-cookie.guard';
import { SuperAdminGuard } from '../auth/super-admin.guard';
import { ListCompanyUsersQueryDto } from './dto/list-company-users-query.dto';
import { UpdateUserRoleDto } from './dto/update-user-role.dto';
import { SuperAdminService } from './super-admin.service';

@Controller('super-admin/users')
@UseGuards(JwtCookieGuard, SuperAdminGuard)
export class SuperAdminController {
  constructor(private readonly superAdmin: SuperAdminService) {}

  @Get()
  list(@Req() req: Request, @Query() query: ListCompanyUsersQueryDto) {
    return this.superAdmin.listCompanyUsers(req, query);
  }

  @Delete(':userId')
  remove(@Req() req: Request, @Param('userId') userId: string) {
    return this.superAdmin.deleteUser(req, userId);
  }

  @Patch(':userId/role')
  patchRole(@Req() req: Request, @Param('userId') userId: string, @Body() body: UpdateUserRoleDto) {
    return this.superAdmin.updateUserRole(req, userId, body.role);
  }
}
