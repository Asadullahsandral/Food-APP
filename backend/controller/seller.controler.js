// import jwt from "jsonwebtoken";

// export const sellerLogin = (req, res) => {
//   try {
//     const { email, password } = req.body;
//     if (!email || !password) {
//       return res
//         .status(400)
//         .json({ message: "Enter Required Field", success: false });
//     }

//     if (
//       email === process.env.SELLER_EMAIL &&
//       password === process.env.SELLER_PASSWORD
//     ) {
//       const token = jwt.sign({ email }, process.env.JWT_SECRET, {
//         expiresIn: "7d",
//       });

//       res.cookie("sellerToken", token, {
//         httpOnly: true,
//         secure: process.env.NODE_ENV === "production",
//         seamSite: process.env.NODE_ENV === "production" ? "none" : "Strict",
//         maxAge: 7 * 24 * 60 * 60 * 1000,
//       });

//       res.status(200).json({ message: "Login Successful", success: true });
//     }
//   } catch (error) {
//     console.log(error);
//     res.status(500).json({ message: "Internal Server Error", success: false });
//   }
// };

// export const sellerLogout = async (req, res) => {
//   try {
//     res.clearCookie("sellerToken", {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       seamSite: process.env.NODE_ENV === "production" ? "none" : "Strict",
//     });
//     res.status(200).json({ message: "Logout Successfully", success: true });
//   } catch (error) {
//     console.log("Seller Logout Error", error);
//     res.status(500).json({ message: "Internal Server Error", success: false });
//   }
// };

// export const isAuthSeller = async (req, res) => {
//   try {
//     res.status(200).json({ success: true });
//   } catch (error) {
//     console.log("Error in is AuthSeller", error);
//     res.status(500).json({ message: "Internal Server Error", success: false });
//   }
// };
import jwt from "jsonwebtoken";
// seller login :/api/seller/login
export const sellerLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (
      password === process.env.SELLER_PASSWORD &&
      email === process.env.SELLER_EMAIL
    ) {
      const token = jwt.sign({ email }, process.env.JWT_SECRET, {
        expiresIn: "7d",
      });
      res.cookie("sellerToken", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "Strict",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });
      return res.status(200).json({
        message: "Login successful",
        success: true,
        seller: { email: email },
        token: token,
      });
    } else {
      return res
        .status(400)
        .json({ message: "Invalid credentials", success: false });
    }
  } catch (error) {
    console.error("Error in sellerLogin:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// check seller auth  : /api/seller/is-auth
export const checkAuth = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
    });
  } catch (error) {
    console.error("Error in checkAuth:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
// logout seller: /api/seller/logout
export const sellerLogout = async (req, res) => {
  try {
    res.clearCookie("sellerToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "Strict",
    });
    return res.status(200).json({
      message: "Logged out successfully",
      success: true,
    });
  } catch (error) {
    console.error("Error in logout:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const verifySellerToken = async (req, res) => {
  try {
    const sellerEmail = req.seller;
    if (!sellerEmail) {
      return res.status(401).json({ message: "Invalid token", success: false });
    }

    if (sellerEmail !== process.env.SELLER_EMAIL) {
      return res
        .status(401)
        .json({ message: "Invalid seller", success: false });
    }

    res.json({
      message: "Token is valid",
      success: true,
      seller: { email: sellerEmail },
    });
  } catch (error) {
    console.error("Error in verifySellerToken:", error);
    res.status(500).json({ message: "Internal Server Error", success: false });
  }
};
