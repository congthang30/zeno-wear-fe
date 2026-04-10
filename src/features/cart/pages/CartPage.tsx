import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, X, ArrowRight } from 'lucide-react';
import './CartPage.css';

// Mock Data
const MOCK_CART_ITEMS = [
  {
    id: 1,
    name: 'Structured Wool Coat',
    color: 'Camel',
    size: 'M',
    price: 2200000,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Essential Oversized Tee',
    color: 'White',
    size: 'L',
    price: 450000,
    quantity: 2,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format&fit=crop'
  }
];

const CartPage = () => {
  const [cartItems, setCartItems] = useState(MOCK_CART_ITEMS);

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(prev => 
      prev.map(item => {
        if (item.id === id) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const removeItem = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 2000000 ? 0 : 35000;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart-container">
        <h2>GIỎ HÀNG TRỐNG</h2>
        <p>Bạn chưa thêm sản phẩm nào vào giỏ hàng.</p>
        <Link to="/" className="hero-btn black-btn">TIẾP TỤC MUA SẮM</Link>
      </div>
    );
  }

  return (
    <div className="cart-page-container">
      <div className="cart-header">
        <h1>GIỎ HÀNG CỦA BẠN</h1>
        <p>{cartItems.length} sản phẩm</p>
      </div>

      <div className="cart-content">
        {/* Cart Items List */}
        <div className="cart-items-section">
          <div className="cart-items-header">
            <span className="col-product">Sản phẩm</span>
            <span className="col-quantity">Số lượng</span>
            <span className="col-total">Tổng</span>
          </div>

          <div className="cart-items-list">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <div className="item-details col-product">
                  <div className="item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="item-info">
                    <h3>{item.name}</h3>
                    <p className="item-variant">Màu: {item.color} / Size: {item.size}</p>
                    <p className="item-price">{item.price.toLocaleString('vi-VN')} đ</p>
                  </div>
                </div>

                <div className="item-actions col-quantity">
                  <div className="quantity-selector">
                    <button onClick={() => updateQuantity(item.id, -1)}><Minus size={16} /></button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}><Plus size={16} /></button>
                  </div>
                  <button className="remove-btn" onClick={() => removeItem(item.id)}>
                    <X size={14} /> Xóa
                  </button>
                </div>

                <div className="item-total col-total">
                  {(item.price * item.quantity).toLocaleString('vi-VN')} đ
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="cart-summary-section">
          <h2>TÓM TẮT ĐƠN HÀNG</h2>
          <div className="summary-details">
            <div className="summary-row">
              <span>Tạm tính</span>
              <span>{subtotal.toLocaleString('vi-VN')} đ</span>
            </div>
            <div className="summary-row">
              <span>Phí vận chuyển</span>
              <span>{shipping === 0 ? 'Miễn phí' : `${shipping.toLocaleString('vi-VN')} đ`}</span>
            </div>
            
            <div className="summary-divider"></div>
            
            <div className="summary-row total-row">
              <span>TỔNG CỘNG</span>
              <span>{total.toLocaleString('vi-VN')} đ</span>
            </div>
          </div>

          <Link to="/checkout" className="checkout-btn" style={{ textDecoration: 'none' }}>
            TIẾN HÀNH THANH TOÁN <ArrowRight size={18} />
          </Link>
          
          <div className="summary-footer">
            <p>Thuế và phí ship thực tế sẽ được tính tại trang thanh toán.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
