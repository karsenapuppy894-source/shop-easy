// import { useEffect, useState } from "react";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import ProductCard from "../components/ProductCard";

// const Products = () => {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     // Dummy Products
//     const data = [
//       {
//         _id: "1",
//         name: "iPhone 15",
//         category: "Mobile",
//         price: 79999,
//         image: "https://via.placeholder.com/250",
//       },
//       {
//         _id: "2",
//         name: "Samsung Galaxy S24",
//         category: "Mobile",
//         price: 74999,
//         image: "https://via.placeholder.com/250",
//       },
//       {
//         _id: "3",
//         name: "HP Laptop",
//         category: "Laptop",
//         price: 59999,
//         image: "https://via.placeholder.com/250",
//       },
//       {
//         _id: "4",
//         name: "Boat Headphone",
//         category: "Accessories",
//         price: 2499,
//         image: "https://via.placeholder.com/250",
//       },
//       {
//         _id: "5",
//         name: "Smart Watch",
//         category: "Electronics",
//         price: 4999,
//         image: "https://via.placeholder.com/250",
//       },
//       {
//         _id: "6",
//         name: "Gaming Mouse",
//         category: "Accessories",
//         price: 1499,
//         image: "https://via.placeholder.com/250",
//       },
//     ];

//     setProducts(data);
//   }, []);

//   return (
//     <>
//       <Navbar />

//       <div style={{ padding: "30px" }}>
//         <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
//           All Products
//         </h2>

//         <div
//           style={{
//             display: "flex",
//             flexWrap: "wrap",
//             justifyContent: "center",
//             gap: "20px",
//           }}
//         >
//           {products.map((product) => (
//             <ProductCard key={product._id} product={product} />
//           ))}
//         </div>
//       </div>

//       <Footer />
//     </>
//   );
// };

// export default Products;


import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/api";

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "30px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
          All Products
        </h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Products;