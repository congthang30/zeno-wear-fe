import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { authApi } from '../api/auth.api';
import { 
  registerSchema, 
  type RegisterFormValues 
} from './register.schema';
import { Link } from 'react-router-dom';
import './RegisterForm.css';

const RegisterForm = () => {
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setSuccessMsg('');
    setErrorMsg('');
    try {
      // Gọi API đăng ký
      const response = await authApi.register({
         email: data.email,
         password: data.password,
         rePassword: data.rePassword,
         fullName: data.fullName,
         dateOfBirth: data.dateOfBirth,
      });
      setSuccessMsg(response?.message || 'Đăng ký thành công!');
    } catch (err: any) {
      // Bắt lỗi từ server
      setErrorMsg(
        err.response?.data?.message || 
        'Đã có lỗi xảy ra, vui lòng thử lại sau.'
      );
    }
  };

  return (
    <div className="register-form-container">
      <h2>Tạo Tài Khoản</h2>
      <p className="subtitle">Tham gia Zeno Wear để bắt đầu mua sắm</p>

      <form onSubmit={handleSubmit(onSubmit)} className="register-form">
        <div className="form-group">
          <label htmlFor="fullName">Họ và Tên</label>
          <input
            id="fullName"
            type="text"
            className="form-control"
            placeholder="VD: Nguyễn Văn A"
            {...register('fullName')}
          />
          {errors.fullName && (
            <span className="error-message">{errors.fullName.message}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            className="form-control"
            placeholder="VD: user@example.com"
            {...register('email')}
          />
          {errors.email && (
            <span className="error-message">{errors.email.message}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="dateOfBirth">Ngày sinh</label>
          <input
            id="dateOfBirth"
            type="date"
            className="form-control"
            {...register('dateOfBirth')}
          />
          {errors.dateOfBirth && (
            <span className="error-message">{errors.dateOfBirth.message}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="password">Mật khẩu</label>
          <input
            id="password"
            type="password"
            className="form-control"
            placeholder="Ít nhất 8 ký tự"
            {...register('password')}
          />
          {errors.password && (
            <span className="error-message">{errors.password.message}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="rePassword">Nhập lại Mật khẩu</label>
          <input
            id="rePassword"
            type="password"
            className="form-control"
            placeholder="Phải khớp với mật khẩu"
            {...register('rePassword')}
          />
          {errors.rePassword && (
            <span className="error-message">{errors.rePassword.message}</span>
          )}
        </div>

        <button 
          type="submit" 
          className="submit-btn" 
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Đang xử lý...' : 'Đăng Ký'}
        </button>

        {successMsg && <div className="api-message success">{successMsg}</div>}
        {errorMsg && <div className="api-message error">{errorMsg}</div>}

        <p className="auth-link-text">
          Đã có tài khoản? <Link to="/auth/login" className="auth-link">Đăng nhập</Link>
        </p>
      </form>
    </div>
  );
};

export default RegisterForm;
