import { Transform } from 'class-transformer';
import { IsString, Matches, MinLength } from 'class-validator';

export class SignUpSuperAdminDto {
  @IsString()
  @MinLength(1)
  email!: string;

  @IsString()
  @MinLength(1)
  name!: string;

  @IsString()
  @MinLength(8)
  password!: string;

  @IsString()
  @MinLength(8)
  confirmPassword!: string;

  @IsString()
  @MinLength(1)
  companyName!: string;

  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.replaceAll(/\D/g, '') : value,
  )
  @IsString()
  @Matches(/^\d{10}$/, { message: '사업자 번호 10자리를 입력해주세요.' })
  bizNumber!: string;
}
