
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container container">

        <Link to="/" className="logo">
          Shop<span>Sphere</span>.
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/cart" className="cart-link">
            <span>Cart</span>
            <span className="cart-count">0</span>
          </NavLink>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;
