import React, { useState } from 'react';
import { MapPin, ShoppingBag } from 'lucide-react';
import './App.css';

const StarbucksMenu = () => {
  const [activeTab, setActiveTab] = useState('menu');
  const [activeCategory, setActiveCategory] = useState('drinks');

  const menuData = {
    drinks: [
      { name: 'Protein Beverages', icon: '🥤', image: 'https://cloudassets.starbucks.com/is/image/sbuxcorp/SBX20250616_IcedVanillaProteinLatte?impolicy=1by1_tight_288&crop=495,495,810,810&wid=288&hei=288&qlt=85' },
      { name: 'Hot Coffee', icon: '☕', image: 'https://cloudassets.starbucks.com/is/image/sbuxcorpstage/CaffeLatte?impolicy=1by1_tight_288&crop=495,495,810,810&wid=288&hei=288&qlt=85' },
      { name: 'Cold Coffee', icon: '🧊', image: 'https://cloudassets.starbucks.com/is/image/sbuxcorpstage/VanillaSweetCreamColdBrew?impolicy=1by1_tight_288&crop=495,495,810,810&wid=288&hei=288&qlt=85' },
      { name: 'Hot Tea', icon: '🍵', image: 'https://cloudassets.starbucks.com/is/image/sbuxcorpstage/HoneyCitrusMintTea?impolicy=1by1_tight_288&crop=495,495,810,810&wid=288&hei=288&qlt=85' },
      { name: 'Cold Tea', icon: '🧃', image: 'https://cloudassets.starbucks.com/is/image/sbuxcorpstage/IcedMatchaTeaLatte?impolicy=1by1_tight_288&crop=495,495,810,810&wid=288&hei=288&qlt=85' },
      { name: 'Refreshers', icon: '🍹', image: 'https://cloudassets.starbucks.com/is/image/sbuxcorpstage/SBX20211210_StrawberryAcaiLemonadeRefreshers?impolicy=1by1_tight_288&crop=495,495,810,810&wid=288&hei=288&qlt=85' },
      { name: 'Frappuccino® Blended Beverage', icon: '🥤', image: 'https://cloudassets.starbucks.com/is/image/sbuxcorp/CaramelRibbonCrunchCremeFrappuccino?impolicy=1by1_tight_288&crop=495,495,810,810&wid=288&hei=288&qlt=85' },
      { name: 'Hot Chocolate, Lemonade & More', icon: '☕', image: 'https://cloudassets.starbucks.com/is/image/sbuxcorpstage/HotChocolate?impolicy=1by1_tight_288&crop=495,495,810,810&wid=288&hei=288&qlt=85' },
      { name: 'Bottled Beverages', icon: '🍶', image: 'https://cloudassets.starbucks.com/is/image/sbuxcorpstage/EvolutionFreshOrganicDefenseUp?impolicy=1by1_tight_288&crop=495,495,810,810&wid=288&hei=288&qlt=85' },
    ],
    food: [
      { name: 'Breakfast', icon: '🍳', image: 'https://cloudassets.starbucks.com/is/image/sbuxcorpstage/EggPestoMozzarellaSandwich?impolicy=1by1_tight_288&crop=495,495,810,810&wid=288&hei=288&qlt=85' },
      { name: 'Bakery', icon: '🥐', image: 'https://cloudassets.starbucks.com/is/image/sbuxcorpstage/SBX20210915_Croissant-onGreen?impolicy=1by1_tight_288&crop=495,495,810,810&wid=288&hei=288&qlt=85' },
      { name: 'Treats', icon: '🍰', image: 'https://cloudassets.starbucks.com/is/image/sbuxcorpstage/SBX20181129_BirthdayCakePop?impolicy=1by1_tight_288&crop=495,495,810,810&wid=288&hei=288&qlt=85' },
      { name: 'Lunch', icon: '🥪', image: 'https://cloudassets.starbucks.com/is/image/sbuxcorpstage/SBX20220207_GrilledCheeseOnSourdough_US?impolicy=1by1_tight_288&crop=495,495,810,810&wid=288&hei=288&qlt=85' },
      { name: 'Snacks', icon: '🥨', image: 'https://cloudassets.starbucks.com/is/image/sbuxcorpstage/Madeleines?impolicy=1by1_tight_288&crop=495,495,810,810&wid=288&hei=288&qlt=85' },
    ],
    atHome: [
      { name: 'Whole Bean', icon: '☕', image: 'https://cloudassets.starbucks.com/is/image/sbuxcorpstage/PikePlaceRoast2022?impolicy=1by1_tight_288&crop=495,495,810,810&wid=288&hei=288&qlt=85' },
      { name: 'Starbucks VIA® Instant', icon: '📦', image: 'https://cloudassets.starbucks.com/is/image/sbuxcorp/SBX20190715_ViaInstantPikePlaceRoast?impolicy=1by1_tight_288&crop=495,495,810,810&wid=288&hei=288&qlt=85' },
      { name: 'Shopping Bag', icon: '🛍️', image: 'https://cloudassets.starbucks.com/is/image/sbuxcorpstage/SBX20210405_SirenShopperBag?impolicy=1by1_tight_288&crop=495,495,810,810&wid=288&hei=288&qlt=85' },
    ],
  };

  const sidebar = {
    drinks: ['Protein Beverages', 'Hot Coffee', 'Cold Coffee', 'Hot Tea', 'Cold Tea', 'Refreshers', 'Frappuccino® Blended Beverage', 'Hot Chocolate, Lemonade & More', 'Bottled Beverages'],
    food: ['Breakfast', 'Bakery', 'Treats', 'Lunch', 'Snacks'],
    atHome: ['Whole Bean', 'Starbucks VIA® Instant', 'Shopping Bag'],
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="header-left">
            <div className="logo">
              <img src="starbucks-logo.svg" alt="Starbucks Logo" className="logo-svg" />
            </div>
            <nav className="main-nav">
              <button className="nav-btn active">MENU</button>
              <button className="nav-btn">REWARDS</button>
              <button className="nav-btn">GIFT CARDS</button>
            </nav>
          </div>
          <div className="header-right">
            <button className="store-btn">
              <MapPin size={20} />
              <span>Find a store</span>
            </button>
            <button className="btn-outline">Sign in</button>
            <button className="btn-outline">Join now</button>
          </div>
        </div>
        
        {/* Sub Navigation */}
        <div className="sub-nav">
          <button 
            onClick={() => setActiveCategory('drinks')}
            className={`sub-nav-btn ${activeCategory === 'drinks' ? 'active' : ''}`}
          >
            Menu
          </button>
          <button 
            onClick={() => setActiveCategory('featured')}
            className={`sub-nav-btn ${activeCategory === 'featured' ? 'active' : ''}`}
          >
            Featured
          </button>
          <button className="sub-nav-btn">Previous</button>
          <button className="sub-nav-btn">Favorites</button>
        </div>
      </header>

      {/* Main Content */}
      <div className="content-wrapper">
        {/* Sidebar */}
        <aside className="sidebar">
          <h2 className="sidebar-title">Drinks</h2>
          <nav className="sidebar-nav">
            {sidebar.drinks.map((item, index) => (
              <button key={index} className="sidebar-link">
                {item}
              </button>
            ))}
          </nav>
          
          <h2 className="sidebar-title">Food</h2>
          <nav className="sidebar-nav">
            {sidebar.food.map((item, index) => (
              <button key={index} className="sidebar-link">
                {item}
              </button>
            ))}
          </nav>
          
          <h2 className="sidebar-title">At Home Coffee</h2>
          <nav className="sidebar-nav">
            {sidebar.atHome.map((item, index) => (
              <button key={index} className="sidebar-link">
                {item}
              </button>
            ))}
          </nav>
        </aside>

        {/* Menu Grid */}
        <main className="main-content">
          <h1 className="page-title">Menu</h1>
          
          <section className="menu-section">
            <h2 className="section-title">Drinks</h2>
            <div className="menu-grid">
              {menuData.drinks.map((item, index) => (
                <button key={index} className="menu-item">
                  <div className="menu-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <span className="menu-item-name">{item.name}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="menu-section">
            <h2 className="section-title">Food</h2>
            <div className="menu-grid">
              {menuData.food.map((item, index) => (
                <button key={index} className="menu-item">
                  <div className="menu-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <span className="menu-item-name">{item.name}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="menu-section">
            <h2 className="section-title">At Home Coffee</h2>
            <div className="menu-grid">
              {menuData.atHome.map((item, index) => (
                <button key={index} className="menu-item">
                  <div className="menu-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <span className="menu-item-name">{item.name}</span>
                </button>
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-banner">
          <span>For item availability</span>
          <button className="footer-banner-btn">Choose a store</button>
        </div>
        
        <div className="footer-links">
          <div className="footer-column">
            <h3 className="footer-heading">About Us</h3>
            <nav className="footer-nav">
              <a href="#">Our Company</a>
              <a href="#">Our Coffee</a>
              <a href="#">About Starbucks</a>
              <a href="#">Starbucks Archive</a>
              <a href="#">Investor Relations</a>
              <a href="#">Customer Service</a>
              <a href="#">Contact Us</a>
            </nav>
          </div>
          
          <div className="footer-column">
            <h3 className="footer-heading">Careers</h3>
            <nav className="footer-nav">
              <a href="#">Culture and Values</a>
              <a href="#">Belonging at Starbucks</a>
              <a href="#">College Achievement Plan</a>
              <a href="#">Alumni Community</a>
              <a href="#">U.S. Careers</a>
              <a href="#">International Careers</a>
            </nav>
          </div>
          
          <div className="footer-column">
            <h3 className="footer-heading">Social Impact</h3>
            <nav className="footer-nav">
              <a href="#">Communities</a>
              <a href="#">Starbucks Foundation</a>
              <a href="#">Sustainability</a>
              <a href="#">Environmental and Social Impact Reporting</a>
            </nav>
          </div>
          
          <div className="footer-column">
            <h3 className="footer-heading">For Business Partners</h3>
            <nav className="footer-nav">
              <a href="#">Landlord Support Center</a>
              <a href="#">Suppliers</a>
              <a href="#">Corporate Gift Card Sales</a>
              <a href="#">Office and Foodservice Coffee</a>
            </nav>
          </div>
          
          <div className="footer-column">
            <h3 className="footer-heading">Order and Pick Up</h3>
            <nav className="footer-nav">
              <a href="#">Order on the App</a>
              <a href="#">Order on the Web</a>
              <a href="#">Delivery</a>
              <a href="#">Order and Pick Up Options</a>
              <a href="#">Explore and Find Coffee for Home</a>
            </nav>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="social-links">
            <button className="social-btn" aria-label="Spotify">
              <i className="bi bi-spotify"></i>
            </button>
            <button className="social-btn" aria-label="Facebook">
              <i className="bi bi-facebook"></i>
            </button>
            <button className="social-btn" aria-label="Pinterest">
              <i className="bi bi-pinterest"></i>
            </button>
            <button className="social-btn" aria-label="Instagram">
              <i className="bi bi-instagram"></i>
            </button>
            <button className="social-btn" aria-label="YouTube">
              <i className="bi bi-youtube"></i>
            </button>
            <button className="social-btn" aria-label="Twitter">
              <i className="bi bi-twitter-x"></i>
            </button>
          </div>
          
          <nav className="legal-nav">
            <a href="#">Privacy Notice</a>
            <a href="#">Consumer Health Privacy Notice</a>
            <a href="#">Terms of Use</a>
            <a href="#">Do Not Sell or Share My Personal Information</a>
            <a href="#">CA Supply Chain Act</a>
            <a href="#">Accessibility</a>
            <a href="#">Cookie Preferences</a>
          </nav>
          
          <p className="copyright">© 2025 Starbucks Coffee Company. All rights reserved.</p>
        </div>
      </footer>

      {/* Shopping Bag Icon */}
      <button className="cart-btn">
        <ShoppingBag size={24} />
      </button>
    </div>
  );
};

export default StarbucksMenu;