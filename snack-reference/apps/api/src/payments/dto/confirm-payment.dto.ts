import { IsOptional, IsString, MinLength } from 'class-validator';

export class ConfirmPaymentDto {
  @IsString()
  @MinLength(1)
  paymentKey!: string;

  @IsString()
  @MinLength(1)
  orderId!: string;

  @IsString()
  @MinLength(1)
  amount!: string;

  @IsOptional()
  @IsString()
  adminMessage?: string;
}
