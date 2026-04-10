export interface UserProfileResponse {
  id?: string;
  email?: string;
  fullName: string;
  dateOfBirth?: string;
  avatar?: string;
  roles?: string[];
}

export interface UpdateProfileRequest {
  fullName?: string;
  dateOfBirth?: string;
  avatar?: string; 
}

export interface UpdatePasswordRequest {
  password?: string;
  newPassword?: string;
  reNewPassword?: string;
}
