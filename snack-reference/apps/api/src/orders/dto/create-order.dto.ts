import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class CreateOrderDto {
  @IsArray()
  @ArrayMinSize(1)
  @Type(() => Number)
  @IsInt({ each: true })
  @Min(1, { each: true })
  cartItemIds!: number[];

  @IsOptional()
  @IsString()
  requestMessage?: string;

  @IsOptional()
  @IsString()
  adminMessage?: string;
}
