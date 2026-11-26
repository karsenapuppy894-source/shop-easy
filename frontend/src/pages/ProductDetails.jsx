// import { useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";

// const ProductDetails = () => {
//   const { id } = useParams();

//   const [product, setProduct] = useState(null);

//   useEffect(() => {
//     const products = [
//       {
//         _id: "1",
//         name: "iPhone 15",
//         category: "Mobile",
//         price: 79999,
//         image: "https://via.placeholder.com/400",
//         description: "Latest Apple iPhone with A16 Bionic Chip.",
//       },
//       {
//         _id: "2",
//         name: "Samsung Galaxy S24",
//         category: "Mobile",
//         price: 74999,
//         image: "https://via.placeholder.com/400",
//         description: "Samsung flagship smartphone.",
//       },
//       {
//         _id: "3",
//         name: "HP Laptop",
//         category: "Laptop",
//         price: 59999,
//         image: "https://via.placeholder.com/400",
//         description: "Powerful laptop for students and professionals.",
//       },
//       {
//         _id: "4",
//         name: "Boat Headphone",
//         category: "Accessories",
//         price: 2499,
//         image: "https://via.placeholder.com/400",
//         description: "Wireless Bluetooth Headphone.",
//       },
//       {
//         _id: "5",
//         name: "Smart Watch",
//         category: "Electronics",
//         price: 4999,
//         image: "https://via.placeholder.com/400",
//         description: "Fitness tracking smartwatch.",
//       },
//       {
//         _id: "6",
//         name: "Gaming Mouse",
//         category: "Accessories",
//         price: 1499,
//         image: "https://via.placeholder.com/400",
//         description: "RGB Gaming Mouse.",
//       },
//     ];

//     const found = products.find((item) => item._id === id);

//     setProduct(found);
//   }, [id]);

//   if (!product) {
//     return (
//       <>
//         <Navbar />
//         <h2 style={{ textAlign: "center", marginTop: "50px" }}>
//           Product Not Found
//         </h2>
//         <Footer />
//       </>
//     );
//   }

//   return (
//     <>
//       <Navbar />

//       <div
//         style={{
//           display: "flex",
//           gap: "40px",
//           padding: "40px",
//           flexWrap: "wrap",
//           justifyContent: "center",
//         }}
//       >
//         <img
//           src={product.image}
//           alt={product.name}
//           style={{
//             width: "350px",
//             borderRadius: "10px",
//           }}
//         />

//         <div>
//           <h1>{product.name}</h1>

//           <h3>{product.category.name}</h3>

//           <h2 style={{ color: "green" }}>₹{product.price}</h2>

//           <p>{product.description}</p>

//           <button
//             style={{
//               marginTop: "20px",
//               padding: "12px 25px",
//               background: "#007bff",
//               color: "white",
//               border: "none",
//               borderRadius: "5px",
//               cursor: "pointer",
//             }}
//             onClick={() => alert("Product Added to Cart")}
//           >
//             Add to Cart
//           </button>
//         </div>
//       </div>

//       <Footer />
//     </>
//   );
// };

// export default ProductDetails;



import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getProduct, addToCart } from "../services/api";

const ProductDetails = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      const data = await getProduct(id);
      setProduct(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    try {
      await addToCart(product.id);
      alert("Product Added Successfully");
    } catch (error) {
      console.log(error);
      alert("Failed to add product");
    }
  };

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

  if (!product) {
    return (
      <>
        <Navbar />
        <h2 style={{ textAlign: "center", marginTop: "50px" }}>
          Product Not Found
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
          display: "flex",
          gap: "40px",
          padding: "40px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "350px",
            borderRadius: "10px",
          }}
        />

        <div>
          <h1>{product.name}</h1>

          <h3>{product.category.name}</h3>

          <h2 style={{ color: "green" }}>₹{product.price}</h2>

          <p>{product.description}</p>

          <p>
            <b>Stock:</b> {product.stock}
          </p>

          <button
            onClick={handleAddToCart}
            style={{
              marginTop: "20px",
              padding: "12px 25px",
              background: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default ProductDetails;