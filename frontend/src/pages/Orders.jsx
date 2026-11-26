import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Orders = () => {
  const orders = [
    {
      id: 1,
      product: "iPhone 15",
      price: 79999,
      status: "Delivered",
    },
    {
      id: 2,
      product: "Boat Headphone",
      price: 2499,
      status: "Shipped",
    },
  ];

  return (
    <>
      <Navbar />

      <div style={{ padding: "30px" }}>
        <h2>My Orders</h2>

        {orders.map((order) => (
          <div
            key={order.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "8px",
            }}
          >
            <h3>{order.product}</h3>

            <p>Price : ₹{order.price}</p>

            <p>Status : {order.status}</p>
          </div>
        ))}
      </div>

      <Footer />
    </>
  );
};

export default Orders;