import axios from "axios";

// ==============================
// Axios Instance
// ==============================

const API = axios.create({
  baseURL: "http://localhost:8000/api",
});

// ==============================
// Authentication APIs
// ==============================

// Register
export const registerUser = async (userData) => {
  try {
    const response = await API.post(
      "/auth/register/",
      userData
    );

    return response.data;
  } catch (error) {
    console.log(error.response?.data);
    throw error;
  }
};

// Login
export const loginUser = async (userData) => {
  try {
    const response = await API.post(
      "/auth/login/",
      userData
    );

    localStorage.setItem(
      "token",
      response.data.access
    );

    localStorage.setItem(
      "refresh",
      response.data.refresh
    );

    return response.data;

  } catch (error) {
    console.log(error.response?.data);
    throw error;
  }
};

// Logout
export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("refresh");
  localStorage.removeItem("username");
  localStorage.removeItem("email");
};

// ==============================
// Category APIs
// ==============================

export const getCategories = async () => {
  try {

    const response = await API.get(
      "/products/categories/"
    );

    return response.data;

  } catch (error) {

    console.log(error.response?.data);

    throw error;
  }
};

// ==============================
// Product APIs
// ==============================

// Get All Products
export const getProducts = async () => {

  try {

    const response = await API.get(
      "/products/"
    );

    return response.data;

  } catch (error) {

    console.log(error.response?.data);

    throw error;
  }
};

// Get Single Product
export const getProduct = async (id) => {

  try {

    const response = await API.get(
      `/products/${id}/`
    );

    return response.data;

  } catch (error) {

    console.log(error.response?.data);

    throw error;
  }
};

// Add Product
export const addProduct = async (productData) => {
  try {
    const token = localStorage.getItem("token");

    const response = await API.post(
      "/products/create/",
      productData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.log("ADD PRODUCT ERROR");
    console.log(error.response?.status);
    console.log(error.response?.data);
    throw error;
  }
};

// Update Product
export const updateProduct = async (
  id,
  productData
) => {

  try {

    const token =
      localStorage.getItem("token");

    const response = await API.put(
      `/products/update/${id}/`,
      productData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type":
            "multipart/form-data",
        },
      }
    );

    return response.data;

  } catch (error) {

    console.log(error.response?.data);

    throw error;
  }
};

// Delete Product
export const deleteProduct = async (
  id
) => {

  try {

    const token =
      localStorage.getItem("token");

    const response = await API.delete(
      `/products/delete/${id}/`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;

  } catch (error) {

    console.log(error.response?.data);

    throw error;
  }
};
// ==============================
// Cart APIs
// ==============================

// Get Cart
export const getCart = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await API.get("/cart/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.log(error.response?.data);
    throw error;
  }
};

// Add To Cart
export const addToCart = async (productId, quantity = 1) => {
  try {
    const token = localStorage.getItem("token");

    const response = await API.post(
      "/cart/add/",
      {
        product_id: productId,
        quantity: quantity,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.log(error.response?.data);
    throw error;
  }
};

// Remove Cart Item
export const removeCartItem = async (id) => {
  try {
    const token = localStorage.getItem("token");

    const response = await API.delete(
      `/cart/remove/${id}/`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.log(error.response?.data);
    throw error;
  }
};

// Clear Cart
export const clearCart = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await API.delete(
      "/cart/clear/",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.log(error.response?.data);
    throw error;
  }
};

// ==============================
// Order APIs
// ==============================

// Place Order
export const placeOrder = async (orderData) => {
  try {
    const token = localStorage.getItem("token");

    const response = await API.post(
      "/orders/",
      orderData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.log(error.response?.data);
    throw error;
  }
};

// Get Orders
export const getOrders = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await API.get(
      "/orders/",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.log(error.response?.data);
    throw error;
  }
};

export default API;