import { NavLink, useNavigate } from "react-router-dom";
import "./Nav.css";

function Nav() {
  const navigate = useNavigate();

  const handleNavLinkClick = (path) => {
    window.scrollTo(0, 0); 
    navigate(path); 
  };

  return (
    <nav className="navbar navbar-expand-lg fixed-top shadow ">
      <div className="container-fluid">
        <a className="navbar-brand" href="/">
          <img src="/e-commerce.png" alt="Logo" id="logo" className="img-fluid  "/>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className={"nav-item mx-3"}>
              <NavLink className="nav-link" to="/" onClick={() => handleNavLinkClick('/')}> 
                Home
              </NavLink>
            </li> 
            <li className="nav-item mx-3 ">
              <NavLink className="nav-link" to="/products" > 
                Products
              </NavLink>
            </li>
            <li className="nav-item mx-3">
              <NavLink className="nav-link" to="/contact">
                Contact Us
              </NavLink>
            </li>
            <li className="nav-item mx-3">
                <NavLink className="nav-link" to="/cart"> 
                  <i className="fa-solid fa-cart-shopping"></i>
                </NavLink>
              </li>
            </ul>

              {/* Search Form */}
              <form className="d-flex">
              <input
                id="search-box"
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
              <button id="search-btn" className="btn" type="submit">
                  <i id="search-icon" className="fa-solid fa-magnifying-glass"></i>
              </button>
              </form>        
        </div>
      </div>
    </nav>
  );
}

export default Nav;
