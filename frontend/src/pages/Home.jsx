import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      <Navbar />

      <div
        style={{
          textAlign: "center",
          padding: "80px 20px",
          minHeight: "70vh",
        }}
      >
        <h1>Welcome to ShopEasy 🛍️</h1>

        <p
          style={{
            fontSize: "20px",
            marginTop: "20px",
          }}
        >
          Best Online Shopping Website
        </p>

        <Link to="/products">
          <button
            style={{
              marginTop: "30px",
              padding: "12px 25px",
              background: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Shop Now
          </button>
        </Link>
      </div>

      <Footer />
    </>
  );
};

export default Home;