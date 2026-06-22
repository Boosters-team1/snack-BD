import { z } from 'zod';
import { superAdminSignupSchema } from './superAdminSignup.schema';

export const inviteSignupSchema = z
  .object({
    password: superAdminSignupSchema.shape.password,
    passwordConfirm: z.string().min(1, { message: '비밀번호를 한 번 더 입력해주세요.' }),
  })
  .refine((d) => d.password === d.passwordConfirm, {
    message: '비밀번호가 일치하지 않습니다.',
    path: ['passwordConfirm'],
  });

export type InviteSignupFormValues = z.infer<typeof inviteSignupSchema>;
