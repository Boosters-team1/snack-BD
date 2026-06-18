import { ArrayMinSize, IsArray, IsString } from 'class-validator';

export class CreatePaymentGroupDto {
  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  orderIds!: string[];
}
