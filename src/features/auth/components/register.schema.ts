import { z } from 'zod';

export const registerSchema = z.object({
  email: z
    .string()
    .min(1, 'Email không được để trống')
    .email('Email không đúng định dạng')
    .max(254, 'Email tối đa 254 ký tự'),
  password: z
    .string()
    .min(8, 'Mật khẩu phải từ 8 ký tự trở lên')
    .max(128, 'Mật khẩu tối đa 128 ký tự'),
  rePassword: z
    .string()
    .min(1, 'Vui lòng nhập lại mật khẩu'),
  fullName: z
    .string()
    .min(1, 'Họ và tên không được để trống')
    .max(200, 'Tên tối đa 200 ký tự'),
  dateOfBirth: z
    .string()
    .min(1, 'Vui lòng chọn ngày sinh')
    .refine((date) => !isNaN(Date.parse(date)), {
      message: 'Ngày sinh không hợp lệ',
    }),
}).refine((data) => data.password === data.rePassword, {
  message: 'Mật khẩu nhập lại không khớp',
  path: ['rePassword'],
});

export type RegisterFormValues = z.infer<typeof registerSchema>;
