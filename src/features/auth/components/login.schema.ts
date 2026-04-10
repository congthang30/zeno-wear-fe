import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email không được để trống')
    .email('Email không đúng định dạng')
    .max(254, 'Email tối đa 254 ký tự'),
  password: z
    .string()
    .min(1, 'Vui lòng nhập mật khẩu')
    .max(128, 'Mật khẩu tối đa 128 ký tự'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
