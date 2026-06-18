import {
  IsNotEmpty,
  IsString,
  IsInt,
  IsPositive,
  IsOptional,
  IsUrl,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateProductModalDto {
  @IsNotEmpty({ message: '상품명을 입력해주세요.' })
  @IsString()
  name!: string;

  @IsInt()
  @IsPositive({ message: '카테고리를 선택해주세요.' })
  @Type(() => Number)
  categoryId!: number;

  @IsInt()
  @IsPositive({ message: '가격은 0보다 큰 숫자여야 합니다.' })
  @Type(() => Number)
  price!: number;

  @IsOptional()
  @IsUrl({}, { message: '올바른 URL 형식을 입력해주세요.' })
  productLink?: string;
}

export class UpdateProductModalDto {
  @IsOptional()
  @IsNotEmpty({ message: '상품명을 입력해주세요.' })
  @IsString()
  name?: string;

  @IsOptional()
  @IsInt()
  @IsPositive({ message: '카테고리를 선택해주세요.' })
  @Type(() => Number)
  categoryId?: number;

  @IsOptional()
  @IsInt()
  @IsPositive({ message: '가격은 0보다 큰 숫자여야 합니다.' })
  @Type(() => Number)
  price?: number;

  @IsOptional()
  @IsUrl({}, { message: '올바른 URL 형식을 입력해주세요.' })
  productLink?: string;
}
