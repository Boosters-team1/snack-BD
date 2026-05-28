import { IsNotEmpty, IsString, MinLength, Matches } from 'class-validator';

export class UpdatePasswordDto {
  @MinLength(8, { message: '비밀번호는 8자 이상이어야 합니다.' })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/, {
    message: '비밀번호는 영문과 숫자를 포함하여 8자 이상이어야 합니다.',
  })
  password!: string;

  @IsNotEmpty({ message: '비밀번호 확인을 입력해주세요.' })
  @IsString()
  passwordConfirm!: string;
}
