import { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Search, ShoppingBag, User, Menu, X } from 'lucide-react';
import './MainLayout.css';

const MainLayout = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className="main-layout">
      {/* Header */}
      <header className="main-header">
        <div className="header-left">
          <button className="icon-btn menu-btn"><Menu size={24} /></button>
          <nav className="desktop-nav">
            <Link to="/men" className="nav-link">MEN</Link>
            <Link to="/women" className="nav-link">WOMEN</Link>
            <Link to="/accessories" className="nav-link">ACCESSORIES</Link>
          </nav>
        </div>
        
        <div className="header-center">
          <Link to="/" className="brand-logo">ZENO.</Link>
        </div>
        
        <div className="header-right">
          <button 
            className="icon-btn search-btn"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            {isSearchOpen ? <X size={22} /> : <Search size={22} />}
          </button>
          <Link to="/profile" className="icon-btn user-btn"><User size={22} /></Link>
          <Link to="/cart" className="icon-btn cart-btn"><ShoppingBag size={22} /></Link>
        </div>

        {/* Search Bar Dropdown */}
        <div className={`search-panel ${isSearchOpen ? 'open' : ''}`}>
          <div className="search-panel-inner">
            <Search size={20} className="search-icon-inside" />
            <input 
              type="text" 
              placeholder="Tìm kiếm sản phẩm, danh mục..." 
              autoFocus={isSearchOpen}
            />
            <button className="close-search-btn" onClick={() => setIsSearchOpen(false)}>
              <X size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="main-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>ZENO.</h4>
            <p>Elevating your style with premium, minimalist fashion. Designed for the modern individual.</p>
          </div>
          <div className="footer-section">
            <h4>SHOP</h4>
            <Link to="/men">Men's Collection</Link>
            <Link to="/women">Women's Collection</Link>
            <Link to="/accessories">Accessories</Link>
            <Link to="/new">New Arrivals</Link>
          </div>
          <div className="footer-section">
            <h4>HELP</h4>
            <Link to="/contact">Contact Us</Link>
            <Link to="/shipping">Shipping & Returns</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/terms">Terms & Conditions</Link>
          </div>
          <div className="footer-section">
            <h4>NEWSLETTER</h4>
            <p>Subscribe to receive updates, access to exclusive deals, and more.</p>
            <div className="subscribe-form">
              <input type="email" placeholder="Enter your email" />
              <button>SUBSCRIBE</button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} ZENO. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
