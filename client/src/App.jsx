import { Route, Routes, useLocation } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import Products from "./pages/Products";
import Navbar from "./components/Navbar";
import MyOrders from "./pages/MyOrders";
import { useAppContext } from "./context/Context";
// import { useAppContext } from "./context/AppContext";
import LoginModal from "./components/LoginModal";
import ProductCategories from "./pages/ProductCategories";
import Footer from "./components/Footer";
import Address from "./pages/Address";
import { Toaster } from "react-hot-toast";
import SellerLayout from "./pages/seller/SellerLayout";
import SellerLogin from "./components/seller/SellerLogin";
import AddProduct from "./pages/seller/AddProduct";
import Orders from "./pages/seller/Orders";
import ProductList from "./pages/seller/ProductList";

function AppContent() {
  const { user, seller } = useAppContext();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const isSellerPath = useLocation().pathname.includes("seller");

  return (
    <div className="text-default min-h-screen">
      {isSellerPath ? null : (
        <Navbar onLoginClick={() => setShowLoginModal(true)} />
      )}
      {showLoginModal && (
        <LoginModal
          isOpen={showLoginModal}
          onClose={() => setShowLoginModal(false)}
        />
      )}
      <Toaster />
      <div className="px-6 md:px-16 lg:px-24 xl:px-32">
        <Routes>
          <Route path="/" element={<Home />} />
          {user ? <Route path="/cart" element={<Cart />} /> : null}
          <Route path="/product/:category/:id" element={<ProductDetails />} />
          <Route path="/products/:category" element={<ProductCategories />} />
          <Route path="/products" element={<Products />} />
          {!user ? null : <Route path="/my-orders" element={<MyOrders />} />}
          <Route path="/add-address" element={<Address />} />
          <Route
            path="/seller"
            element={seller ? <SellerLayout /> : <SellerLogin />}
          >
            <Route index element={seller ? <AddProduct /> : null} />
            <Route
              path="product-list"
              element={seller ? <ProductList /> : null}
            />
            <Route path="orders" element={seller ? <Orders /> : null} />
          </Route>
        </Routes>
      </div>
      {isSellerPath ? null : <Footer />}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
