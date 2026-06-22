import { IsIn, IsOptional, IsString } from 'class-validator';

export class UpdateAdminOrderDto {
  @IsOptional()
  @IsIn(['APPROVED', 'REJECTED'])
  status?: 'APPROVED' | 'REJECTED';

  @IsOptional()
  @IsString()
  adminMessage?: string;
}
