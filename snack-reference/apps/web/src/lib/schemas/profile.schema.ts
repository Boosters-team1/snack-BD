import { z } from 'zod';

export const profileSchema = z
  .object({
    company: z.string().optional(),
    password: z
      .string()
      .optional()
      .refine((val) => !val || val.length > 0, {
        message: '비밀번호를 입력해주세요.',
      })
      .refine((val) => !val || val.length >= 8, {
        message: '비밀번호는 최소 8자 이상이어야 합니다.',
      })
      .refine((val) => !val || /[a-zA-Z]/.test(val), {
        message: '영문자를 포함해야 합니다.',
      })
      .refine((val) => !val || /[0-9]/.test(val), {
        message: '숫자를 포함해야 합니다.',
      })
      .refine((val) => !val || /[^a-zA-Z0-9]/.test(val), {
        message: '특수문자를 포함해야 합니다.',
      }),
    confirmPassword: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.password && data.password.length > 0) {
        return data.password === data.confirmPassword;
      }
      return true;
    },
    {
      message: '비밀번호가 일치하지 않습니다.',
      path: ['confirmPassword'],
    },
  );

export type ProfileFormValues = z.infer<typeof profileSchema>;
