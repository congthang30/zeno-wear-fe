import { Outlet } from 'react-router-dom';
import './AuthLayout.css';

const AuthLayout = () => {
  return (
    <div className="auth-layout">
      {/* Left side: Premium fashion brand image */}
      <div className="auth-left">
        <div className="auth-overlay">
          <div className="auth-brand">
            <h1>ZENO.</h1>
            <p>ELEVATE YOUR STYLE</p>
          </div>
        </div>
      </div>
      {/* Right side: Login/Signup form area */}
      <div className="auth-right">
        <main className="auth-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AuthLayout;
