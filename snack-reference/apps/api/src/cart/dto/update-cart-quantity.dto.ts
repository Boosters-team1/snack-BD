import { Type } from 'class-transformer';
import { IsInt } from 'class-validator';

export class UpdateCartQuantityDto {
  @Type(() => Number)
  @IsInt()
  quantity!: number;
}
