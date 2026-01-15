import React, { createContext, useEffect } from "react";
import { AuthProvider } from "./AuthContext";

import { CartProvider } from "./CartContext";
import { useAuthContext, useCartContext } from "./Context";

// Create main app context
const AppContext = createContext();

// Combined provider component that wraps both contexts
export const AppProvider = ({ children }) => {
  return (
    <AuthProvider>
      <CartProvider>
        <CombinedContextProvider>{children}</CombinedContextProvider>
      </CartProvider>
    </AuthProvider>
  );
};

// Internal component that combines both contexts
const CombinedContextProvider = ({ children }) => {
  const authContext = useAuthContext();
  const cartContext = useCartContext();

  // Load cart from backend when user is authenticated
  useEffect(() => {
    if (authContext.user) {
      cartContext.loadCartFromBackend();
    }
  }, [authContext.user]);

  // Clear cart when user logs out
  useEffect(() => {
    if (!authContext.isAuthenticated) {
      cartContext.clearCart();
    }
  }, [authContext.isAuthenticated]);

  // Combined context value
  const combinedValue = {
    // Auth context values
    ...authContext,

    // Cart context values
    ...cartContext,
  };

  return (
    <AppContext.Provider value={combinedValue}>{children}</AppContext.Provider>
  );
};

// Custom hook to use the context
// export const useAppContext = () => {
//   const context = useContext(AppContext);
//   if (!context) {
//     throw new Error("useAppContext must be used within an AppProvider");
//   }
//   return context;
// };

export default AppContext;
