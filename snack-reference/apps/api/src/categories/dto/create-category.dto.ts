import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString, Min, MinLength, ValidateIf } from 'class-validator';

export class CreateCategoryDto {
  @IsString()
  @MinLength(1)
  name!: string;

  @IsOptional()
  @ValidateIf((_, value) => value !== null && value !== undefined)
  @Type(() => Number)
  @IsInt()
  @Min(1)
  parentId?: number | null;
}
