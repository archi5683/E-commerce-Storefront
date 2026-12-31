import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <Link to="/">ShopSphere</Link>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart (0)</Link>
      </div>

    </nav>
  );
}

export default Navbar;