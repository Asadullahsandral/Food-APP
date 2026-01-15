import React, { useEffect, useState } from "react";
// import { useAppContext } from "../../context/AppContext";
import { useAppContext } from "../../context/Context";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function SellerLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { seller, loginSeller } = useAppContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (seller) {
      navigate("/seller");
    }
  }, [seller, navigate]);

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/seller/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        // Store seller data and token in context (which will persist to localStorage)
        loginSeller(data.seller, data.token);
        navigate("/seller");
        toast.success(data.message || "Login successful!");

        // Clear form
        setEmail("");
        setPassword("");
      } else {
        toast.error(data.message || "Login failed");
      }
    } catch (error) {
      console.error("Seller login error:", error);
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    !seller && (
      <div className="fixed top-0 right-0 bottom-0 left-0 flex justify-center items-center z-40 text-gray-600 bg-black/50">
        <form
          onSubmit={submitHandler}
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="flex flex-col gap-4 m-auto items-start p-8 py-12 w-80 sm:w-[352px] rounded-lg shadow-xl border border-gray-200 bg-white"
        >
          <p className="text-2xl font-medium m-auto">
            <span className="text-indigo-500">Seller</span> Login
          </p>

          <div className="w-full ">
            <p>Email</p>
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              placeholder="type here"
              className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
              type="email"
              required
            />
          </div>
          <div className="w-full ">
            <p>Password</p>
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              placeholder="type here"
              className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
              type="password"
              required
            />
          </div>

          <button
            disabled={loading}
            className="bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-300 transition-all text-white w-full py-2 rounded-md cursor-pointer"
          >
            {loading ? "Loading..." : "Login"}
          </button>
        </form>
      </div>
    )
  );
}

export default SellerLogin;
