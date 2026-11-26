import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 40px",
        background: "#222",
        color: "#fff",
      }}
    >
      <h2>ShopEasy</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/" style={linkStyle}>
          Home
        </Link>

        <Link to="/products" style={linkStyle}>
          Products
        </Link>

        <Link to="/cart" style={linkStyle}>
          Cart
        </Link>

        <Link to="/orders" style={linkStyle}>
          Orders
        </Link>

        <Link to="/login" style={linkStyle}>
          Login
        </Link>

        <Link to="/register" style={linkStyle}>
          Register
        </Link>

        <Link to="/admin" style={linkStyle}>
          Admin
        </Link>
      </div>
    </nav>
  );
};

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "bold",
};

export default Navbar;