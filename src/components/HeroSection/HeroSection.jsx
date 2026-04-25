import { Link } from "react-router-dom"
import "./HeroSection.css"

function HeroSection() {
  return (
    <div className="hero-section">
      <div className="hero-content">
        <h1>Discover Exciting Deals!</h1>
        <p>Shop now and enjoy exclusive discounts on our top products.</p>
        <Link to="/products" id="shop-now-btn" className="btn">Shop Now <span><i className="fa-solid fa-cart-shopping"></i></span></Link>
      </div>
    </div>
  )
}

export default HeroSection


