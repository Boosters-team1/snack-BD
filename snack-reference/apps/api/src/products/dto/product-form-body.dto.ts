import { Transform } from 'class-transformer';
import { IsInt, IsString, Min, MinLength } from 'class-validator';

function toInt(value: unknown): number {
  return typeof value === 'string' ? Number.parseInt(value, 10) : Number(value);
}

export class ProductFormBodyDto {
  @IsString()
  @MinLength(1)
  name!: string;

  @Transform(({ value }) => toInt(value))
  @IsInt()
  @Min(0)
  price!: number;

  @IsString()
  @MinLength(1)
  linkUrl!: string;

  @Transform(({ value }) => toInt(value))
  @IsInt()
  @Min(1)
  categoryId!: number;
}
