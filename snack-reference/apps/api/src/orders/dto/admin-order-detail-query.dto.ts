import { IsIn, IsOptional } from 'class-validator';

export class AdminOrderDetailQueryDto {
  @IsOptional()
  @IsIn(['pending', 'unpaid', 'approved'])
  status?: 'pending' | 'unpaid' | 'approved';
}
