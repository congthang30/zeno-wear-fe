import axiosClient from '../../../api/axios.client';
import type { RegisterDto, RegisterResponseDto } from '../interfaces/register.dto';
import type { LoginDto, LoginResponseDto } from '../interfaces/login.dto';

export const authApi = {
  register: (data: RegisterDto): Promise<RegisterResponseDto> => {
    return axiosClient.post('/auth/register', data);
  },
  login: (data: LoginDto): Promise<LoginResponseDto> => {
    return axiosClient.post('/auth/login', data);
  },
};
