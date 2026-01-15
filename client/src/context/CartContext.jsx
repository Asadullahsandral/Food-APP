import React, { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";

axios.defaults.withCredentials = true;
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

// Create cart context
const CartContext = createContext();

// Cart provider component
export const CartProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem("cartItems")) || {}
  );
  const [searchQuery, setSearchQuery] = useState("");

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get("/api/product/list");
      if (data.success) {
        setProducts(data.products);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error);
    }
  };

  const loadCartFromBackend = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/cart/get`,
        {
          credentials: "include",
        }
      );
      const data = await response.json();
      if (data.success && data.cartItems) {
        setCartItems(data.cartItems);
        localStorage.setItem("cartItems", JSON.stringify(data.cartItems));
      }
    } catch (error) {
      console.error("Error loading cart from backend:", error);
    }
  };

  const addToCart = (itemId) => {
    let cartData = structuredClone(cartItems || {});
    if (cartData[itemId]) {
      cartData[itemId] += 1;
    } else {
      cartData[itemId] = 1;
    }
    setCartItems(cartData);
    localStorage.setItem("cartItems", JSON.stringify(cartData));
    toast.success("Item Add To Cart");
  };

  const updateCrtItems = (itemsId, quantity) => {
    let cartData = structuredClone(cartItems);
    cartData[itemsId] = quantity;
    setCartItems(cartData);
    localStorage.setItem("cartItems", JSON.stringify(cartData));
  };

  const cartCount = () => {
    let totalCount = 0;
    for (const item in cartItems) {
      totalCount += cartItems[item];
    }
    return totalCount;
  };

  const totalCartAmount = () => {
    let totalAmount = 0;
    for (const items in cartItems) {
      let itemInfo = products.find((product) => product._id === items);
      if (cartItems[items] > 0) {
        totalAmount += cartItems[items] * itemInfo.offerPrice;
      }
    }
    return Math.floor(totalAmount * 100) / 100;
  };

  const removeFromCart = (itemId) => {
    const cartData = structuredClone(cartItems);
    if (cartData[itemId]) {
      cartData[itemId] -= 1;
      if (cartData[itemId] === 0) {
        delete cartData[itemId];
      }
      toast.success("Removed From Cart");
      setCartItems(cartData);
      localStorage.setItem("cartItems", JSON.stringify(cartData));
    }
  };

  const clearCart = () => {
    setCartItems({});
    localStorage.removeItem("cartItems");
  };

  // Update cart in backend when cartItems change
  useEffect(() => {
    const updateCart = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/api/cart/update`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ cartItems }),
            credentials: "include",
          }
        );
        const data = await response.json();
        if (data.success) {
          console.log(data.message);
        } else {
          toast.error(data.message);
        }
      } catch (error) {
        toast.error(error);
      }
    };

    // Only update cart in backend if user is logged in
    const token = localStorage.getItem("token");
    if (token && Object.keys(cartItems).length > 0) {
      updateCart();
    }
  }, [cartItems]);

  // Fetch products on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  // Cart context value
  const cartValue = {
    products,
    setProducts,
    cartItems,
    setCartItems,
    searchQuery,
    setSearchQuery,
    addToCart,
    updateCrtItems,
    cartCount,
    totalCartAmount,
    removeFromCart,
    clearCart,
    fetchProducts,
    loadCartFromBackend,
    axios,
  };

  return (
    <CartContext.Provider value={cartValue}>{children}</CartContext.Provider>
  );
};

// Custom hook to use cart context
// export const useCartContext = () => {
//   const context = useContext(CartContext);
//   if (!context) {
//     throw new Error("useCartContext must be used within a CartProvider");
//   }
//   return context;
// };

export default CartContext;
