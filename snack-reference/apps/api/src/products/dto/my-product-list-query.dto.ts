import { IsIn, IsOptional } from 'class-validator';
import { OrderListQueryDto } from '../../common/dto/order-list-query.dto';

export class MyProductListQueryDto extends OrderListQueryDto {
  @IsOptional()
  @IsIn(['latest', 'priceLow', 'priceHigh'])
  declare orderBy?: 'latest' | 'priceLow' | 'priceHigh';
}
