import { useContext } from "react";
import AppContext from "./AppContext";
import AuthContext from "./AuthContext";
import CartContext from "./CartContext";

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};

// import { createContext } from "react";

// export const Context = createContext({
//   navigate: null,
//   user: null,
//   setUser: () => {},
//   seller: null,
//   setSeller: () => {},
//   showUserLogin: null,
//   setShowUserLogin: () => {},
//   products: null,
//   searchQuery: null,
//   setSearchQuery: () => {},
//   cartItems: null,
//   setCartItems: () => {},
//   addToCart: () => {},
//   updateCrtItems: () => {},
//   cartCount: () => {},
//   totalCartAmount: () => {},
//   removeFromCart: () => {},
//   axios: () => {},
//   fetchProducts: () => {},
// });

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  return context;
};

export const useCartContext = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCartContext must be used within a CartProvider");
  }
  return context;
};
