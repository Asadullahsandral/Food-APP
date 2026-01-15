import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
// import { useAppContext } from "../context/AppContext";
import { useAppContext } from "../context/Context";
import toast from "react-hot-toast";

function Navbar({ onLoginClick }) {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  // const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const { user, logout, cartCount, searchQuery, setSearchQuery } =
    useAppContext();

  useEffect(() => {
    if (searchQuery.length > 0) {
      navigate("/products");
    }
  }, [searchQuery, navigate]);

  const handleLogout = async () => {
    try {
      // Call logout API
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/user/logout`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          logout(); // This will clear localStorage and state
          navigate("/");
          toast.success(data.message || "Logged out successfully");
        } else {
          toast.error(data.message || "Logout failed");
        }
      } else {
        // If API call fails, still logout locally
        logout();
        navigate("/");
        toast.success("Logged out successfully");
      }
    } catch (error) {
      console.error("Logout error:", error);
      // Still logout locally even if API call fails
      logout();
      navigate("/");
      toast.success("Logged out successfully");
    }
  };

  const handleCartClick = () => {
    if (user) {
      navigate("/cart");
    } else {
      toast.error("Please login to access cart");
    }
  };

  const handleOrdersClick = () => {
    if (user) {
      navigate("/my-orders");
    } else {
      toast.error("Please login to view orders");
    }
  };

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">
      <Link to={"/"}>
        <h1 className="font-bold text-2xl text-orange-600">Grocery App </h1>
      </Link>

      {/* Desktop Menu */}
      <div className="hidden sm:flex items-center gap-8">
        <Link to={"/"}>Home</Link>
        <Link to={"/products"}>All Products</Link>

        <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
          <input
            onChange={(e) => {
              setSearchQuery(e.target.value);
            }}
            className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
            type="text"
            placeholder="Search products"
          />
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.836 10.615 15 14.695"
              stroke="#7A7B7D"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              clipRule="evenodd"
              d="M9.141 11.738c2.729-1.136 4.001-4.224 2.841-6.898S7.67.921 4.942 2.057C2.211 3.193.94 6.281 2.1 8.955s4.312 3.92 7.041 2.783"
              stroke="#7A7B7D"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="relative cursor-pointer" onClick={handleCartClick}>
          <img src={assets.cart_icon} alt="" className="w-7 h-7" />
          <button className="absolute -top-2 -right-3 text-xs text-white bg-indigo-500 w-[18px] h-[18px] rounded-full">
            {cartCount ? cartCount() : 0}
          </button>
        </div>
        {user ? (
          <div className="relative group">
            <img src={assets.profile_icon} alt="" className="w-10" />
            <ul className="hidden group-hover:block absolute top-10 roght-0 bg-white shadow border border-gray-200 py-2 w-30 rounded-md z-40 text-sm">
              <li onClick={handleOrdersClick} className="p-1.5 cursor-pointer">
                My Orders
              </li>
              <li onClick={handleLogout} className="p-1.5 cursor-pointer">
                Logout
              </li>
            </ul>
          </div>
        ) : (
          <button
            onClick={onLoginClick}
            className="cursor-pointer px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full"
          >
            Login
          </button>
        )}
      </div>

      <div className="flex items-center gap-6 md:hidden">
        <div className="relative cursor-pointer" onClick={handleCartClick}>
          <img
            src={assets.cart_icon}
            alt=""
            className="md:w-7 w-5 md:h-7 h-5"
          />
          <button className="absolute -top-2 -right-3 text-xs text-white bg-indigo-500 w-[18px] h-[18px] rounded-full">
            {cartCount ? cartCount() : 0}
          </button>
        </div>
        <button
          onClick={() => (open ? setOpen(false) : setOpen(true))}
          aria-label="Menu"
          className="sm:hidden"
        >
          {/* Menu Icon SVG */}
          <svg
            width="21"
            height="15"
            viewBox="0 0 21 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="21" height="1.5" rx=".75" fill="#426287" />
            <rect x="8" y="6" width="13" height="1.5" rx=".75" fill="#426287" />
            <rect
              x="6"
              y="13"
              width="15"
              height="1.5"
              rx=".75"
              fill="#426287"
            />
          </svg>
        </button>
      </div>
      {/* Mobile Menu */}
      <div
        className={`${
          open ? "flex" : "hidden"
        } absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm md:hidden z-50`}
      >
        <Link to={"/"} onClick={() => setOpen(false)}>
          Home
        </Link>
        <Link to={"/products"} onClick={() => setOpen(false)}>
          All Products
        </Link>

        {user ? (
          <div className="relative">
            <div
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="cursor-pointer"
            >
              <img src={assets.profile_icon} alt="" className="w-10" />
            </div>
            {dropdownOpen && (
              <ul className="absolute top-10  bg-white shadow border border-gray-200 py-2 w-30 rounded-md z-50 text-sm">
                <li
                  onClick={() => {
                    handleOrdersClick();
                    setDropdownOpen(false);
                  }}
                  className="p-1.5 cursor-pointer"
                >
                  My Orders
                </li>
                <li
                  onClick={() => {
                    handleLogout();
                    setDropdownOpen(false);
                  }}
                  className="p-1.5 cursor-pointer"
                >
                  Logout
                </li>
              </ul>
            )}
          </div>
        ) : (
          <button
            onClick={() => {
              onLoginClick();
              setOpen(false);
            }}
            className="cursor-pointer px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full"
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
