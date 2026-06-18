import { IsIn, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';
import { BOARD_CATEGORIES } from '../board.constants';

export class CreateBoardPostDto {
  @IsString()
  @IsNotEmpty()
  @IsIn([...BOARD_CATEGORIES])
  category!: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(120)
  title!: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  @MaxLength(8000)
  content!: string;
}
