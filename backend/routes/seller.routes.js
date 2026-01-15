import express from "express";
import {
  // isAuthSeller,
  checkAuth,
  sellerLogin,
  sellerLogout,
  verifySellerToken,
} from "../controller/seller.controler.js";
import { authSeller } from "../middlewares/authSeller.js";

const router = express.Router();

router.post("/login", sellerLogin);
router.get("/is-auth", authSeller, checkAuth);
router.get("/logout", authSeller, sellerLogout);
router.get("/verify", authSeller, verifySellerToken);

export default router;
