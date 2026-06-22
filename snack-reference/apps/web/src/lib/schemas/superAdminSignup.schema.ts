import { z } from 'zod';

export const superAdminSignupSchema = z
  .object({
    name: z.string().min(1, { message: '이름을 입력해주세요.' }),
    email: z
      .string()
      .min(1, { message: '이메일을 입력해주세요.' })
      .pipe(z.email({ message: '유효하지 않은 이메일입니다.' })),
    password: z
      .string()
      .min(1, { message: '비밀번호를 입력해주세요.' })
      .min(8, { message: '비밀번호는 최소 8자 이상이어야 합니다.' })
      .regex(/[a-zA-Z]/, { message: '비밀번호에 영문자를 포함해야 합니다.' })
      .regex(/[0-9]/, { message: '비밀번호에 숫자를 포함해야 합니다.' })
      .regex(/[^a-zA-Z0-9]/, { message: '비밀번호에 특수문자를 포함해야 합니다.' }),
    passwordConfirm: z.string().min(1, { message: '비밀번호를 한 번 더 입력해주세요.' }),
    companyName: z.string().min(1, { message: '회사명을 입력해주세요.' }),
    bizNumber: z
      .string()
      .min(1, { message: '사업자 번호를 입력해주세요.' })
      .refine((s) => s.replaceAll(/\D/g, '').length === 10, {
        message: '10자리 사업자 번호를 입력해주세요.',
      }),
  })
  .refine((d) => d.password === d.passwordConfirm, {
    message: '비밀번호가 일치하지 않습니다.',
    path: ['passwordConfirm'],
  });

export type SuperAdminSignupFormValues = z.infer<typeof superAdminSignupSchema>;
