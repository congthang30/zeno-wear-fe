import axiosClient from '../../../api/axios.client';
import type { 
  UpdateProfileRequest, 
  UpdatePasswordRequest, 
  UserProfileResponse 
} from '../interfaces/user.dto';

export const userApi = {
  getProfile: () => {
    return axiosClient.get<any, UserProfileResponse>('/users/me');
  },
  
  updateProfile: (data: UpdateProfileRequest) => {
    return axiosClient.patch<any, any>('/users/me', data);
  },
  
  updatePassword: (data: UpdatePasswordRequest) => {
    return axiosClient.post<any, any>('/auth/me/password', data);
  }
};
