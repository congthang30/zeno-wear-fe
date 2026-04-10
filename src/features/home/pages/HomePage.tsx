import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './HomePage.css';

// Mock Data
const MOCK_CATEGORIES = [
  { id: 1, name: 'Menswear', image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=800&auto=format&fit=crop' },
  { id: 2, name: 'Womenswear', image: 'https://images.unsplash.com/photo-1550614000-4b95d466f272?q=80&w=800&auto=format&fit=crop' },
  { id: 3, name: 'Accessories', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop' },
];

const MOCK_PRODUCTS = [
  { id: 1, name: 'Essential Oversized Tee', price: '$45.00', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format&fit=crop', category: 'MEN' },
  { id: 2, name: 'Structured Wool Coat', price: '$220.00', image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?q=80&w=600&auto=format&fit=crop', category: 'WOMEN' },
  { id: 3, name: 'Minimalist Leather Bag', price: '$150.00', image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=600&auto=format&fit=crop', category: 'ACCESSORIES' },
  { id: 4, name: 'Pleated Trousers', price: '$85.00', image: 'https://images.unsplash.com/photo-1594938298596-eb5fd3f56b50?q=80&w=600&auto=format&fit=crop', category: 'MEN' },
];

const HomePage = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-image-container">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop" 
            alt="Hero Fashion" 
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <h2 className="hero-subtitle">SPRING / SUMMER 2026</h2>
          <h1 className="hero-title">REDEFINE<br/>YOUR ESSENTIALS</h1>
          <Link to="/shop" className="hero-btn">DISCOVER COLLECTION</Link>
        </div>
      </section>

      {/* Marquee/Statement */}
      <section className="statement-section">
        <p className="statement-text">
          Crafted for the modern minimalist. Uncompromising quality meets timeless design.
        </p>
      </section>

      {/* Categories Grid */}
      <section className="categories-section">
        <div className="section-header">
          <h2>SHOP BY CATEGORY</h2>
        </div>
        <div className="categories-grid">
          {MOCK_CATEGORIES.map(category => (
            <Link to={`/category/${category.id}`} key={category.id} className="category-card">
              <img src={category.image} alt={category.name} />
              <div className="category-card-overlay">
                <h3>{category.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="section-header">
          <h2>TRENDING NOW</h2>
          <Link to="/shop" className="view-all-link">
            VIEW ALL <ArrowRight size={18} />
          </Link>
        </div>
        <div className="products-grid">
          {MOCK_PRODUCTS.map(product => (
            <Link to={`/product/${product.id}`} key={product.id} className="product-card">
              <div className="product-image-wrapper">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">{product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Brand Ethos */}
      <section className="ethos-section">
        <div className="ethos-image">
          <img src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1000&auto=format&fit=crop" alt="Brand Ethos" />
        </div>
        <div className="ethos-content">
          <h2>SUSTAINABLE ELEGANCE</h2>
          <p>
            We believe in creating pieces that outlast trends. Our commitment to sustainable practices 
            ensures that every garment is crafted with respect for both the artisan and the environment.
            Experience the intersection of conscious creation and elevated design.
          </p>
          <Link to="/about" className="outline-btn">READ OUR STORY</Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
