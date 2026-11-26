import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getCart, removeCartItem } from "../services/api";

const Cart = () => {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const data = await getCart();

      console.log("Cart Data:", data);

      if (data && data.items) {
        setCartItems(data.items);
      } else {
        setCartItems([]);
      }
    } catch (error) {
      console.log(error);
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (id) => {
    try {
      await removeCartItem(id);
      fetchCart();
    } catch (error) {
      console.log(error);
      alert("Failed to remove product");
    }
  };

  const total = cartItems.reduce((sum, item) => {
    return sum + Number(item.product_price) * item.quantity;
  }, 0);

  if (loading) {
    return (
      <>
        <Navbar />
        <h2 style={{ textAlign: "center", marginTop: "50px" }}>
          Loading...
        </h2>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div
        style={{
          maxWidth: "1000px",
          margin: "30px auto",
          padding: "20px",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
          Shopping Cart
        </h2>

        {cartItems.length === 0 ? (
          <h3 style={{ textAlign: "center" }}>
            Your Cart is Empty
          </h3>
        ) : (
          <>
            {cartItems.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  border: "1px solid #ddd",
                  borderRadius: "10px",
                  padding: "20px",
                  marginBottom: "20px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    gap: "20px",
                    alignItems: "center",
                  }}
                >
                  <img
                    src={`http://localhost:8000${item.product_image}`}
                    alt={item.product_name}
                    style={{
                      width: "120px",
                      height: "120px",
                      objectFit: "cover",
                      borderRadius: "10px",
                    }}
                  />

                  <div>
                    <h3>{item.product_name}</h3>

                    <p>
                      Price : ₹{item.product_price}
                    </p>

                    <p>
                      Quantity : {item.quantity}
                    </p>

                    <p>
                      Total : ₹{item.total_price}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleRemove(item.id)}
                  style={{
                    background: "red",
                    color: "white",
                    border: "none",
                    padding: "10px 18px",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  Remove
                </button>
              </div>
            ))}

            <div
              style={{
                textAlign: "right",
                marginTop: "30px",
              }}
            >
              <h2>Total Amount : ₹{total}</h2>

              <button
                onClick={() => navigate("/checkout")}
                style={{
                  background: "green",
                  color: "white",
                  border: "none",
                  padding: "12px 25px",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Proceed To Checkout
              </button>
            </div>
          </>
        )}
      </div>

      <Footer />
    </>
  );
};

export default Cart;
