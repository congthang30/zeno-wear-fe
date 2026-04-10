import { z } from 'zod';

export const updateProfileSchema = z.object({
  fullName: z.string().min(2, 'Tên phải có ít nhất 2 ký tự').optional(),
  dateOfBirth: z.string().optional(),
  avatar: z.string().url('Đường dẫn avatar không hợp lệ').optional().or(z.literal('')),
});

export type UpdateProfileValues = z.infer<typeof updateProfileSchema>;

export const updatePasswordSchema = z.object({
  password: z.string().min(1, 'Vui lòng nhập mật khẩu hiện tại'),
  newPassword: z.string().min(6, 'Mật khẩu mới phải có ít nhất 6 ký tự'),
  reNewPassword: z.string().min(6, 'Vui lòng xác nhận mật khẩu mới'),
}).refine((data) => data.newPassword === data.reNewPassword, {
  message: 'Xác nhận mật khẩu không khớp',
  path: ['reNewPassword'],
});

export type UpdatePasswordValues = z.infer<typeof updatePasswordSchema>;
