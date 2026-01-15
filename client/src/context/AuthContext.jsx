import React, {
  createContext,
  // useContext,
  useReducer,
  useEffect,
  useState,
} from "react";

// Initial state for authentication
const authInitialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  seller: JSON.parse(localStorage.getItem("seller")) || null,
  token: localStorage.getItem("token") || null,
  sellerToken: localStorage.getItem("sellerToken") || null,
  isAuthenticated: !!(
    localStorage.getItem("token") || localStorage.getItem("sellerToken")
  ),
  loading: false,
  error: null,
};

// Action types for authentication
const AUTH_ACTIONS = {
  LOGIN_USER: "LOGIN_USER",
  LOGIN_SELLER: "LOGIN_SELLER",
  LOGOUT: "LOGOUT",
  SET_LOADING: "SET_LOADING",
  SET_ERROR: "SET_ERROR",
  CLEAR_ERROR: "CLEAR_ERROR",
};

// Auth reducer function
const authReducer = (state, action) => {
  switch (action.type) {
    case AUTH_ACTIONS.LOGIN_USER:
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        seller: null,
        sellerToken: null,
        isAuthenticated: true,
        loading: false,
        error: null,
      };

    case AUTH_ACTIONS.LOGIN_SELLER:
      return {
        ...state,
        seller: action.payload.seller,
        sellerToken: action.payload.token,
        user: null,
        token: null,
        isAuthenticated: true,
        loading: false,
        error: null,
      };

    case AUTH_ACTIONS.LOGOUT:
      return {
        ...state,
        user: null,
        seller: null,
        token: null,
        sellerToken: null,
        isAuthenticated: false,
        loading: false,
        error: null,
      };

    case AUTH_ACTIONS.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case AUTH_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    case AUTH_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };

    default:
      return state;
  }
};

// Create auth context
const AuthContext = createContext();

// Auth provider component
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, authInitialState);
  const [showUserLogin, setShowUserLogin] = useState(false);

  // Persist authentication state to localStorage
  useEffect(() => {
    if (state.user && state.token) {
      localStorage.setItem("user", JSON.stringify(state.user));
      localStorage.setItem("token", state.token);
      localStorage.removeItem("seller");
      localStorage.removeItem("sellerToken");
    } else if (state.seller && state.sellerToken) {
      localStorage.setItem("seller", JSON.stringify(state.seller));
      localStorage.setItem("sellerToken", state.sellerToken);
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    } else {
      // Clear all auth data on logout
      localStorage.removeItem("user");
      localStorage.removeItem("seller");
      localStorage.removeItem("token");
      localStorage.removeItem("sellerToken");
    }
  }, [state.user, state.seller, state.token, state.sellerToken]);

  // Check token validity on app start
  useEffect(() => {
    const checkAuthStatus = async () => {
      const token = localStorage.getItem("token");
      const sellerToken = localStorage.getItem("sellerToken");

      if (token) {
        try {
          // Verify user token with backend
          const response = await fetch(
            `${import.meta.env.VITE_BACKEND_URL}/api/user/verify`,
            {
              credentials: "include",
            }
          );

          if (!response.ok) {
            // Token is invalid, logout
            dispatch({ type: AUTH_ACTIONS.LOGOUT });
          }
        } catch (error) {
          console.error("Token verification failed:", error);
          dispatch({ type: AUTH_ACTIONS.LOGOUT });
        }
      } else if (sellerToken) {
        try {
          // Verify seller token with backend
          const response = await fetch(
            `${import.meta.env.VITE_BACKEND_URL}/api/seller/verify`,
            {
              credentials: "include",
            }
          );

          if (!response.ok) {
            // Token is invalid, logout
            dispatch({ type: AUTH_ACTIONS.LOGOUT });
          }
        } catch (error) {
          console.error("Seller token verification failed:", error);
          dispatch({ type: AUTH_ACTIONS.LOGOUT });
        }
      }
    };

    checkAuthStatus();
  }, []);

  // Auth action creators
  const loginUser = (userData, token) => {
    dispatch({
      type: AUTH_ACTIONS.LOGIN_USER,
      payload: { user: userData, token },
    });
    document.cookie = `token=${token}; path=/;`;
  };

  const loginSeller = (sellerData, token) => {
    dispatch({
      type: AUTH_ACTIONS.LOGIN_SELLER,
      payload: { seller: sellerData, token },
    });
    document.cookie = `sellerToken=${token}; path=/;`;
  };

  const logout = () => {
    dispatch({ type: AUTH_ACTIONS.LOGOUT });
    // Clear cart items from localStorage when logging out
    localStorage.removeItem("cartItems");
  };

  const setLoading = (loading) => {
    dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: loading });
  };

  const setError = (error) => {
    dispatch({ type: AUTH_ACTIONS.SET_ERROR, payload: error });
  };

  const clearError = () => {
    dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR });
  };

  // Auth context value
  const authValue = {
    ...state,
    loginUser,
    loginSeller,
    logout,
    setLoading,
    setError,
    clearError,
    showUserLogin,
    setShowUserLogin,
  };

  return (
    <AuthContext.Provider value={authValue}>{children}</AuthContext.Provider>
  );
};

// Custom hook to use auth context
// export const useAuthContext = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error("useAuthContext must be used within an AuthProvider");
//   }
//   return context;
// };

export default AuthContext;
