import express from "express";
import { authUser } from "../middlewares/authUser.js";
import { getCart, updateCart } from "../controller/cart.controller.js";

const router = express.Router();

router.get("/get", authUser, getCart);
router.post("/update", authUser, updateCart);

export default router;
