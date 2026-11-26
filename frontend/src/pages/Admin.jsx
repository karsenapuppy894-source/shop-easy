import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import {
  getProducts,
  getCategories,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../services/api";

const Admin = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category_id: "",
    featured: false,
    is_available: true,
    image: null,
  });

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  // ------------------------
  // Load Products
  // ------------------------

  const loadProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.log(error);
      alert("Failed to Load Products");
    } finally {
      setLoading(false);
    }
  };

  // ------------------------
  // Load Categories
  // ------------------------

  const loadCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (error) {
      console.log(error);
    }
  };

  // ------------------------
  // Handle Form Change
  // ------------------------

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === "file") {
      setFormData({
        ...formData,
        image: files[0],
      });
    } else if (type === "checkbox") {
      setFormData({
        ...formData,
        [name]: checked,
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  // ------------------------
  // Reset Form
  // ------------------------

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      price: "",
      stock: "",
      category_id: "",
      featured: false,
      is_available: true,
      image: null,
    });

    setEditingId(null);
  };
    // ------------------------
  // Add / Update Product
  // ------------------------

  const handleAddProduct = async (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("price", formData.price);
    data.append("stock", formData.stock);
    data.append("category_id", formData.category_id);
    data.append("featured", formData.featured);
    data.append("is_available", formData.is_available);

    if (formData.image) {
      data.append("image", formData.image);
    }

    try {
      if (editingId) {
        await updateProduct(editingId, data);
        alert("Product Updated Successfully");
      } else {
        await addProduct(data);
        alert("Product Added Successfully");
      }

      resetForm();
      setShowForm(false);
      loadProducts();

    } catch (error) {
      console.log(error);
      alert("Operation Failed");
    }
  };

  // ------------------------
  // Edit Product
  // ------------------------

  const handleEdit = (product) => {
    setEditingId(product.id);

    setShowForm(true);

    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      category_id: product.category.id,
      featured: product.featured,
      is_available: product.is_available,
      image: null,
    });
  };

  // ------------------------
  // Delete Product
  // ------------------------

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await deleteProduct(id);

      alert("Product Deleted Successfully");

      loadProducts();

    } catch (error) {
      console.log(error);

      alert("Delete Failed");
    }
  };

  // ------------------------
  // Loading Screen
  // ------------------------

  if (loading) {
    return (
      <>
        <Navbar />

        <h2
          style={{
            textAlign: "center",
            marginTop: "50px",
          }}
        >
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
          maxWidth: "1200px",
          margin: "40px auto",
          padding: "20px",
        }}
      >
        <h1 style={{ marginBottom: "20px" }}>
          Admin Dashboard
        </h1>

        <button
          onClick={() => {
            resetForm();
            setShowForm(!showForm);
          }}
          style={{
            background: "green",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "5px",
            cursor: "pointer",
            marginBottom: "20px",
          }}
        >
          {showForm ? "Close Form" : "Add Product"}
        </button>

        {showForm && (
          <form
            onSubmit={handleAddProduct}
            style={{
              marginBottom: "30px",
              border: "1px solid #ddd",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <input
              type="text"
              name="name"
              placeholder="Product Name"
              value={formData.name}
              onChange={handleChange}
              required
              style={inputStyle}
            />

            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleChange}
              required
              style={inputStyle}
            />

            <input
              type="number"
              name="price"
              placeholder="Price"
              value={formData.price}
              onChange={handleChange}
              required
              style={inputStyle}
            />

            <input
              type="number"
              name="stock"
              placeholder="Stock"
              value={formData.stock}
              onChange={handleChange}
              required
              style={inputStyle}
            />

            <select
              name="category_id"
              value={formData.category_id}
              onChange={handleChange}
              required
              style={inputStyle}
            >
              <option value="">Select Category</option>

              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>

            <input
              type="file"
              name="image"
              onChange={handleChange}
              style={{
                marginBottom: "15px",
              }}
            />

            <br />

            <label>
              <input
                type="checkbox"
                name="featured"
                checked={formData.featured}
                onChange={handleChange}
              />
              {" "}Featured Product
            </label>

            <br />
            <br />

            <button
              type="submit"
              style={{
                background: editingId ? "#007bff" : "green",
                color: "white",
                border: "none",
                padding: "10px 20px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              {editingId ? "Update Product" : "Save Product"}
            </button>
          </form>
        )}
                <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#222",
                color: "white",
              }}
            >
              <th style={th}>ID</th>
              <th style={th}>Image</th>
              <th style={th}>Name</th>
              <th style={th}>Category</th>
              <th style={th}>Price</th>
              <th style={th}>Stock</th>
              <th style={th}>Action</th>
            </tr>
          </thead>

          <tbody>
            {products.length === 0 ? (
              <tr>
                <td
                  colSpan="7"
                  style={{
                    textAlign: "center",
                    padding: "30px",
                  }}
                >
                  No Products Found
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id}>
                  <td style={td}>{product.id}</td>

                  <td style={td}>
                    <img
                      src={product.image}
                      alt={product.name}
                      style={{
                        width: "70px",
                        height: "70px",
                        objectFit: "cover",
                        borderRadius: "5px",
                      }}
                    />
                  </td>

                  <td style={td}>{product.name}</td>

                  <td style={td}>
                    {product.category?.name}
                  </td>

                  <td style={td}>
                    ₹{product.price}
                  </td>

                  <td style={td}>
                    {product.stock}
                  </td>

                  <td style={td}>
                    <button
                      onClick={() => handleEdit(product)}
                      style={{
                        background: "#007bff",
                        color: "white",
                        border: "none",
                        padding: "8px 15px",
                        borderRadius: "5px",
                        cursor: "pointer",
                        marginRight: "10px",
                      }}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(product.id)}
                      style={{
                        background: "red",
                        color: "white",
                        border: "none",
                        padding: "8px 15px",
                        borderRadius: "5px",
                        cursor: "pointer",
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Footer />
    </>
  );
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
};

const th = {
  border: "1px solid #ddd",
  padding: "12px",
};

const td = {
  border: "1px solid #ddd",
  padding: "12px",
  textAlign: "center",
};

export default Admin;