import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Truck, Wallet, Plus, MapPin } from 'lucide-react';
import './CheckoutPage.css';

// Using the same mock data for consistency in this demo
const MOCK_CHECKOUT_ITEMS = [
  {
    id: 1,
    name: 'Structured Wool Coat',
    size: 'M',
    price: 2200000,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Essential Oversized Tee',
    size: 'L',
    price: 450000,
    quantity: 2,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format&fit=crop'
  }
];

// Mock Address Data
const MOCK_ADDRESSES = [
  {
    id: 1,
    name: 'Nguyễn Văn A',
    phone: '0901 234 567',
    address: '123 Đường Lê Lợi, Phường Bến Nghé, Quận 1',
    city: 'Hồ Chí Minh',
    isDefault: true,
  },
  {
    id: 2,
    name: 'Nguyễn Văn A (Công ty)',
    phone: '0901 234 567',
    address: 'Tòa nhà Bitexco, Số 2 Hải Triều, Quận 1',
    city: 'Hồ Chí Minh',
    isDefault: false,
  }
];

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [selectedAddressId, setSelectedAddressId] = useState<number>(MOCK_ADDRESSES[0].id);
  const [isAddingAddress, setIsAddingAddress] = useState(false);

  const subtotal = MOCK_CHECKOUT_ITEMS.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 2000000 ? 0 : 35000;
  const total = subtotal + shipping;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/checkout/success');
  };

  return (
    <div className="checkout-container">
      <div className="checkout-header">
        <h1>THANH TOÁN</h1>
        <p>Vui lòng chọn địa chỉ và phương thức giao hàng</p>
      </div>

      <div className="checkout-content">
        <div className="checkout-left">
          <form id="checkout-form" onSubmit={handlePlaceOrder}>
            
            {/* Delivery Details - Using Saved Addresses */}
            <div className="checkout-section">
              <div className="section-title-wrapper">
                <h2 className="section-title"><MapPin size={20} /> Địa chỉ giao hàng</h2>
              </div>
              
              <div className="address-list">
                {MOCK_ADDRESSES.map((addr) => (
                  <label 
                    key={addr.id} 
                    className={`address-card ${selectedAddressId === addr.id ? 'active' : ''}`}
                  >
                    <input 
                      type="radio" 
                      name="address" 
                      value={addr.id}
                      checked={selectedAddressId === addr.id}
                      onChange={() => setSelectedAddressId(addr.id)}
                    />
                    <div className="address-info">
                      <div className="address-header">
                        <strong>{addr.name}</strong>
                        <span className="address-phone">{addr.phone}</span>
                        {addr.isDefault && <span className="default-badge">Mặc định</span>}
                      </div>
                      <p className="address-text">{addr.address}</p>
                      <p className="address-city">{addr.city}</p>
                    </div>
                  </label>
                ))}

                <button 
                  type="button" 
                  className="add-address-btn outline-btn"
                  onClick={() => setIsAddingAddress(!isAddingAddress)}
                >
                  <Plus size={18} /> THÊM ĐỊA CHỈ MỚI
                </button>
              </div>

              {/* Add New Address Form Modal/Inline */}
              {isAddingAddress && (
                <div className="new-address-form slide-down">
                  <h3>Nhập thông tin địa chỉ mới</h3>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Họ và tên</label>
                      <input type="text" className="form-control" placeholder="Nguyễn Văn B" />
                    </div>
                    <div className="form-group">
                      <label>Số điện thoại</label>
                      <input type="tel" className="form-control" placeholder="09xxxxxxx" />
                    </div>
                    <div className="form-group full-width">
                      <label>Địa chỉ</label>
                      <input type="text" className="form-control" placeholder="Số nhà, đường, phường/xã" />
                    </div>
                    <div className="form-group">
                      <label>Tỉnh/Thành phố</label>
                      <input type="text" className="form-control" placeholder="Hồ Chí Minh" />
                    </div>
                  </div>
                  <div className="form-actions">
                    <button type="button" className="cancel-btn" onClick={() => setIsAddingAddress(false)}>Hủy</button>
                    <button type="button" className="save-btn black-btn" onClick={() => setIsAddingAddress(false)}>LƯU ĐỊA CHỈ</button>
                  </div>
                </div>
              )}
            </div>

            {/* Payment Methods */}
            <div className="checkout-section">
              <h2 className="section-title">Phương thức thanh toán</h2>
              <div className="payment-methods">
                <label className={`payment-method-card ${paymentMethod === 'cod' ? 'active' : ''}`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="cod" 
                    checked={paymentMethod === 'cod'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <Truck size={24} />
                  <div className="payment-info">
                    <h3>Thanh toán khi nhận hàng (COD)</h3>
                    <p>Trả tiền mặt khi giao hàng</p>
                  </div>
                </label>

                <label className={`payment-method-card ${paymentMethod === 'credit' ? 'active' : ''}`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="credit" 
                    checked={paymentMethod === 'credit'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <CreditCard size={24} />
                  <div className="payment-info">
                    <h3>Thẻ Tín dụng / Ghi nợ</h3>
                    <p>Thanh toán an toàn qua cổng Stripe</p>
                  </div>
                </label>

                <label className={`payment-method-card ${paymentMethod === 'ewallet' ? 'active' : ''}`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="ewallet" 
                    checked={paymentMethod === 'ewallet'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <Wallet size={24} />
                  <div className="payment-info">
                    <h3>Ví điện tử</h3>
                    <p>Momo, ZaloPay, VNPay</p>
                  </div>
                </label>
              </div>

              {paymentMethod === 'credit' && (
                <div className="credit-card-details">
                  <div className="form-group full-width">
                    <label>Số thẻ</label>
                    <input type="text" className="form-control" placeholder="0000 0000 0000 0000" />
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Ngày hết hạn</label>
                      <input type="text" className="form-control" placeholder="MM/YY" />
                    </div>
                    <div className="form-group">
                      <label>CVC</label>
                      <input type="text" className="form-control" placeholder="123" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>

        {/* Order Summary box */}
        <div className="checkout-right">
          <div className="order-summary-box">
            <h2>ĐƠN HÀNG CỦA BẠN</h2>
            
            <div className="summary-items-list">
              {MOCK_CHECKOUT_ITEMS.map((item) => (
                <div key={item.id} className="summary-item">
                  <div className="thumb-wrapper">
                    <img src={item.image} alt={item.name} />
                    <span className="qty-badge">{item.quantity}</span>
                  </div>
                  <div className="item-meta">
                    <h4>{item.name}</h4>
                    <p>Size: {item.size}</p>
                  </div>
                  <div className="item-price">
                    {(item.price * item.quantity).toLocaleString('vi-VN')} đ
                  </div>
                </div>
              ))}
            </div>

            <div className="summary-calculations">
              <div className="calc-row">
                <span>Tạm tính</span>
                <span>{subtotal.toLocaleString('vi-VN')} đ</span>
              </div>
              <div className="calc-row">
                <span>Phí vận chuyển</span>
                <span>{shipping === 0 ? 'Miễn phí' : `${shipping.toLocaleString('vi-VN')} đ`}</span>
              </div>
            </div>

            <div className="summary-total">
              <span>TỔNG CỘNG</span>
              <span className="total-amount">{total.toLocaleString('vi-VN')} đ</span>
            </div>

            <button type="submit" form="checkout-form" className="place-order-btn">
              XÁC NHẬN ĐẶT HÀNG
            </button>
            <p className="secure-badge">🔒 Phân quyền thanh toán mã hóa AES-256 an toàn tuyệt đối</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
