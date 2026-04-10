import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { authApi } from '../api/auth.api';
import { type LoginFormValues, loginSchema } from './login.schema';
import { useNavigate, Link } from 'react-router-dom';
import './RegisterForm.css'; // Sử dụng chung giao diện

const LoginForm = () => {
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setErrorMsg('');
    try {
      const response = await authApi.login({
         email: data.email,
         password: data.password,
      });
      // Lưu token vào localStorage sau khi đăng nhập thành công
      if (response && response.token) {
        localStorage.setItem('token', response.token);
      }
      
      // Có thể chuyển về trang Home hoặc Dashboard
      navigate('/');
    } catch (err: any) {
      setErrorMsg(
        err.response?.data?.message || 
        'Đã có lỗi xảy ra, vui lòng kiểm tra lại thông tin.'
      );
    }
  };

  return (
    <div className="register-form-container">
      <h2>Đăng Nhập</h2>
      <p className="subtitle">Chào mừng trở lại Zeno Wear</p>

      <form onSubmit={handleSubmit(onSubmit)} className="register-form">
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
          <label htmlFor="password">Mật khẩu</label>
          <input
            id="password"
            type="password"
            className="form-control"
            placeholder="Nhập mật khẩu của bạn"
            {...register('password')}
          />
          {errors.password && (
            <span className="error-message">{errors.password.message}</span>
          )}
        </div>

        <button 
          type="submit" 
          className="submit-btn" 
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Đảm xử lý...' : 'Đăng Nhập'}
        </button>

        {errorMsg && <div className="api-message error">{errorMsg}</div>}
        
        <p className="auth-link-text">
          Chưa có tài khoản? <Link to="/auth/register" className="auth-link">Đăng ký ngay</Link>
        </p>
      </form>
    </div>
  );
};

export default LoginForm;
