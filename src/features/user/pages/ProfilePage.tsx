import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { userApi } from '../api/user.api';
import { 
  updateProfileSchema, 
  updatePasswordSchema,
  type UpdateProfileValues, 
  type UpdatePasswordValues
} from '../components/user.schema';
import { User, Lock, Camera } from 'lucide-react';
import './ProfilePage.css';

const ProfilePage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [profileMsg, setProfileMsg] = useState({ type: '', text: '' });
  const [passwordMsg, setPasswordMsg] = useState({ type: '', text: '' });

  const profileForm = useForm<UpdateProfileValues>({
    resolver: zodResolver(updateProfileSchema)
  });

  const passwordForm = useForm<UpdatePasswordValues>({
    resolver: zodResolver(updatePasswordSchema)
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const data = await userApi.getProfile();
      profileForm.reset({
        fullName: data.fullName || '',
        dateOfBirth: data.dateOfBirth ? data.dateOfBirth.split('T')[0] : '', // Format for date input
        avatar: data.avatar || ''
      });
    } catch (error) {
      console.error('Failed to fetch profile', error);
      // Giả sử có lỗi do chưa đăng nhập hoặc token hết hạn
    } finally {
      setIsLoading(false);
    }
  };

  const onUpdateProfile = async (data: UpdateProfileValues) => {
    setProfileMsg({ type: '', text: '' });
    try {
      // Create payload handling Date transformation if necessary
      const payload = {
        ...data,
        dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth).toISOString() : undefined,
      };
      await userApi.updateProfile(payload);
      setProfileMsg({ type: 'success', text: 'Cập nhật thông tin thành công!' });
    } catch (error: any) {
      setProfileMsg({ 
        type: 'error', 
        text: error.response?.data?.message || 'Có lỗi xảy ra khi cập nhật thông tin.' 
      });
    }
  };

  const onUpdatePassword = async (data: UpdatePasswordValues) => {
    setPasswordMsg({ type: '', text: '' });
    try {
      await userApi.updatePassword(data);
      setPasswordMsg({ type: 'success', text: 'Đổi mật khẩu thành công!' });
      passwordForm.reset(); // clear form
    } catch (error: any) {
      setPasswordMsg({ 
        type: 'error', 
        text: error.response?.data?.message || 'Có lỗi xảy ra khi đổi mật khẩu.' 
      });
    }
  };

  if (isLoading) {
    return <div className="profile-loading">Đang tải thông tin...</div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>TÀI KHOẢN CỦA TÔI</h1>
        <p>Quản lý thông tin cá nhân và bảo mật</p>
      </div>

      <div className="profile-content">
        {/* Profile Info Section */}
        <div className="profile-section">
          <div className="section-title">
            <User size={20} />
            <h2>Thông Tin Cá Nhân</h2>
          </div>
          
          <form onSubmit={profileForm.handleSubmit(onUpdateProfile)} className="profile-form">
            <div className="avatar-preview">
              <div className="avatar-circle">
                {profileForm.watch('avatar') ? (
                  <img src={profileForm.watch('avatar')} alt="Avatar" />
                ) : (
                  <Camera size={30} color="#999" />
                )}
              </div>
            </div>

            <div className="form-group">
              <label>Họ và tên</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Nhập họ và tên"
                {...profileForm.register('fullName')} 
              />
              {profileForm.formState.errors.fullName && (
                <span className="error-message">{profileForm.formState.errors.fullName.message}</span>
              )}
            </div>

            <div className="form-group">
              <label>Ngày sinh</label>
              <input 
                type="date" 
                className="form-control" 
                {...profileForm.register('dateOfBirth')} 
              />
              {profileForm.formState.errors.dateOfBirth && (
                <span className="error-message">{profileForm.formState.errors.dateOfBirth.message}</span>
              )}
            </div>

            <div className="form-group">
              <label>URL / Link ảnh đại diện</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="https://example.com/avatar.jpg"
                {...profileForm.register('avatar')} 
              />
              {profileForm.formState.errors.avatar && (
                <span className="error-message">{profileForm.formState.errors.avatar.message}</span>
              )}
            </div>

            <button 
              type="submit" 
              className="submit-btn black-btn"
              disabled={profileForm.formState.isSubmitting}
            >
              {profileForm.formState.isSubmitting ? 'Đang lưu...' : 'LƯU THAY ĐỔI'}
            </button>
            
            {profileMsg.text && (
              <div className={`api-message ${profileMsg.type}`}>{profileMsg.text}</div>
            )}
          </form>
        </div>

        {/* Change Password Section */}
        <div className="profile-section">
          <div className="section-title">
            <Lock size={20} />
            <h2>Đổi Mật Khẩu</h2>
          </div>
          
          <form onSubmit={passwordForm.handleSubmit(onUpdatePassword)} className="profile-form">
            <div className="form-group">
              <label>Mật khẩu hiện tại</label>
              <input 
                type="password" 
                className="form-control" 
                placeholder="Nhập mật khẩu hiện tại"
                {...passwordForm.register('password')} 
              />
              {passwordForm.formState.errors.password && (
                <span className="error-message">{passwordForm.formState.errors.password.message}</span>
              )}
            </div>

            <div className="form-group">
              <label>Mật khẩu mới</label>
              <input 
                type="password" 
                className="form-control" 
                placeholder="Nhập mật khẩu mới"
                {...passwordForm.register('newPassword')} 
              />
              {passwordForm.formState.errors.newPassword && (
                <span className="error-message">{passwordForm.formState.errors.newPassword.message}</span>
              )}
            </div>

            <div className="form-group">
              <label>Nhập lại mật khẩu mới</label>
              <input 
                type="password" 
                className="form-control" 
                placeholder="Xác nhận mật khẩu mới"
                {...passwordForm.register('reNewPassword')} 
              />
              {passwordForm.formState.errors.reNewPassword && (
                <span className="error-message">{passwordForm.formState.errors.reNewPassword.message}</span>
              )}
            </div>

            <button 
              type="submit" 
              className="submit-btn outline-btn"
              disabled={passwordForm.formState.isSubmitting}
            >
              {passwordForm.formState.isSubmitting ? 'Đang cập nhật...' : 'CẬP NHẬT MẬT KHẨU'}
            </button>
            
            {passwordMsg.text && (
              <div className={`api-message ${passwordMsg.type}`}>{passwordMsg.text}</div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
