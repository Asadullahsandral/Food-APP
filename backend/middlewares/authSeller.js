// import jwt from "jsonwebtoken";

// export const authSeller = (req, res, next) => {
//   try {
//     const { sellerToken } = req.cookie;
//     if (!sellerToken) {
//       return res.status(500).json({ message: "UnAuthorized", success: false });
//     }
//     const decoded = jwt.verify(sellerToken, process.env.JWT_SECRET);
//     if (decoded.email === process.env.SELLER_EMAIL) {
//       next();
//     }
//   } catch (error) {
//     console.log("Authentication Error", error);
//     res.status(500).json({ message: "UnAuthorized", success: false });
//   }
// };
import jwt from "jsonwebtoken";
export const authSeller = async (req, res, next) => {
  const { sellerToken } = req.cookies;
  if (!sellerToken) {
    return res.status(401).json({ message: "Unauthorized", success: false });
  }
  try {
    const decoded = jwt.verify(sellerToken, process.env.JWT_SECRET);
    if (decoded.email === process.env.SELLER_EMAIL) {
      req.seller = decoded.email; // Add this line to set the seller email in req
      return next();
    } else {
      return res.status(403).json({ message: "Forbidden", success: false });
    }
  } catch (error) {
    console.error("Error in authSeller middleware:", error);
    return res.status(401).json({ message: "Invalid token", success: false });
  }
};
