// import { Link } from "react-router-dom";

// const ProductCard = ({ product }) => {
//   return (
//     <div
//       style={{
//         width: "250px",
//         border: "1px solid #ddd",
//         borderRadius: "10px",
//         padding: "15px",
//         textAlign: "center",
//         boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
//       }}
//     >
//       <img
//         src={product.image}
//         alt={product.name}
//         style={{
//           width: "100%",
//           height: "200px",
//           objectFit: "cover",
//           borderRadius: "10px",
//         }}
//       />

//       <h3>{product.name}</h3>

//       <p>{product.category}</p>

//       <h2 style={{ color: "green" }}>₹{product.price}</h2>

//       <Link to={`/products/${product._id}`}>
//         <button
//           style={{
//             padding: "10px 15px",
//             background: "#007bff",
//             color: "white",
//             border: "none",
//             borderRadius: "5px",
//             cursor: "pointer",
//           }}
//         >
//           View Details
//         </button>
//       </Link>
//     </div>
//   );
// };

// export default ProductCard;







import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div
      style={{
        width: "250px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        textAlign: "center",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
      }}
    >
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: "100%",
          height: "200px",
          objectFit: "cover",
          borderRadius: "10px",
        }}
      />

      <h3>{product.name}</h3>

      <p>{product.category.name}</p>

      <h2 style={{ color: "green" }}>₹{product.price}</h2>

      <Link to={`/products/${product.id}`}>
        <button
          style={{
            padding: "10px 15px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          View Details
        </button>
      </Link>
    </div>
  );
};

export default ProductCard;
