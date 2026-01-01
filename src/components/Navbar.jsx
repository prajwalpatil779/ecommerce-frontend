import { Link, useNavigate } from "react-router-dom";
import { isLoggedIn, logout } from "../utils/auth";
import logo from "../assets/logo.png";

function Navbar() {
  const navigate = useNavigate();
  const loggedIn = isLoggedIn();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="nav-left">
        <img src={logo} alt="Logo" className="logo" />
        <Link to="/" className="brand">E-Commerce</Link>
      </div>

      <nav className="nav-links">
        <Link to="/">Products</Link>

        {loggedIn && (
          <>
            <Link to="/cart">Cart</Link>
            <Link to="/orders">Orders</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/checkout">Checkout</Link>
            <button onClick={handleLogout} className="logout">Logout</button>
          </>
        )}

        {!loggedIn && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
