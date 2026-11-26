// import { useState } from "react";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";

// const Checkout = () => {
//   const [address, setAddress] = useState("");

//   const placeOrder = (e) => {
//     e.preventDefault();

//     if (!address) {
//       alert("Enter Delivery Address");
//       return;
//     }

//     alert("Order Placed Successfully");
//   };

//   return (
//     <>
//       <Navbar />

//       <div
//         style={{
//           width: "400px",
//           margin: "40px auto",
//         }}
//       >
//         <h2>Checkout</h2>

//         <form onSubmit={placeOrder}>
//           <textarea
//             rows="5"
//             placeholder="Enter Delivery Address"
//             value={address}
//             onChange={(e) => setAddress(e.target.value)}
//             style={{
//               width: "100%",
//               padding: "10px",
//             }}
//           />

//           <button
//             style={{
//               width: "100%",
//               marginTop: "20px",
//               padding: "12px",
//               background: "#007bff",
//               color: "white",
//               border: "none",
//             }}
//           >
//             Place Order
//           </button>
//         </form>
//       </div>

//       <Footer />
//     </>
//   );
// };

// export default Checkout;

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Checkout = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "",
    payment: "COD",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const placeOrder = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.phone ||
      !formData.email ||
      !formData.address ||
      !formData.city ||
      !formData.state ||
      !formData.pincode ||
      !formData.country
    ) {
      alert("Please fill all fields");
      return;
    }

    alert(
      `Order Placed Successfully!\n\nPayment: ${formData.payment}`
    );
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          width: "500px",
          margin: "40px auto",
          padding: "25px",
          border: "1px solid #ddd",
          borderRadius: "10px",
          background: "#fff",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Checkout</h2>

        <form onSubmit={placeOrder}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            style={inputStyle}
          />

          <textarea
            name="address"
            placeholder="Delivery Address"
            rows="4"
            value={formData.address}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="text"
            name="state"
            placeholder="State"
            value={formData.state}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={formData.pincode}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="text"
            name="country"
            placeholder="Country"
            value={formData.country}
            onChange={handleChange}
            style={inputStyle}
          />

          <select
            name="payment"
            value={formData.payment}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="COD">Cash on Delivery</option>
            <option value="Razorpay">Razorpay</option>
          </select>

          <button style={buttonStyle}>
            Place Order
          </button>
        </form>
      </div>

      <Footer />
    </>
  );
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  border: "1px solid #ccc",
  borderRadius: "5px",
  boxSizing: "border-box",
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  background: "green",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "16px",
};

export default Checkout;