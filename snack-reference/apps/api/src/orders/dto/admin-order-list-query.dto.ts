import { IsIn, IsOptional, IsString } from 'class-validator';
import { OrderListQueryDto } from '../../common/dto/order-list-query.dto';

export class AdminOrderListQueryDto extends OrderListQueryDto {
  @IsIn(['pending', 'unpaid', 'approved'])
  status!: 'pending' | 'unpaid' | 'approved';

  @IsOptional()
  @IsString()
  from?: string;

  @IsOptional()
  @IsString()
  to?: string;
}
