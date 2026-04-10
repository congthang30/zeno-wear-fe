export interface RegisterDto {
  email: string;
  password?: string;
  rePassword?: string;
  fullName: string;
  dateOfBirth: string | Date;
}

export interface RegisterResponseDto {
  message: string;
}
