import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, { message: '이메일을 입력해주세요.' })
    .pipe(z.email({ message: '유효하지 않은 이메일입니다.' })),
  password: z
    .string()
    .nonempty({ message: '비밀번호를 입력해주세요.' })
    .min(8, { message: '비밀번호는 8자 이상이어야 합니다.' }),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
