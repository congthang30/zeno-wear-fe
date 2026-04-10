export interface LoginDto {
  email: string;
  password?: string;
}

export interface LoginResponseDto {
  message: string;
  token: string;
}
