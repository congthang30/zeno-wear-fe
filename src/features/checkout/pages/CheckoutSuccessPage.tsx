import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import './CheckoutSuccessPage.css';

const CheckoutSuccessPage = () => {
  return (
    <div className="success-container">
      <div className="success-content">
        <CheckCircle size={80} color="#000" strokeWidth={1} className="success-icon" />
        <h1>ĐẶT HÀNG THÀNH CÔNG!</h1>
        <p className="success-message">
          Cảm ơn bạn đã mua sắm tại ZENO. Mã đơn hàng của bạn là <strong>#ZN{Math.floor(Math.random() * 90000) + 10000}</strong>.
        </p>
        <p className="success-desc">
          Chúng tôi đã gửi email xác nhận cùng chi tiết đơn hàng đến hòm thư của bạn. Vui lòng kiểm tra hộp thư (kể cả mục thư rác).
        </p>
        
        <div className="success-actions">
          <Link to="/" className="hero-btn black-btn">TIẾP TỤC MUA SẮM</Link>
          <Link to="/profile" className="hero-btn outline-btn">XEM ĐƠN HÀNG</Link>
        </div>
      </div>
    </div>
  );
};

export default CheckoutSuccessPage;
