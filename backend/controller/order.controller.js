import Order from "../models/order.model.js";
import Product from "../models/product.model.js";

export const placeOrderCOD = async (req, res) => {
  try {
    const userId = req.user;
    const { items, address } = req.body;
    if (!address || !items || items.length === 0) {
      return res
        .status(400)
        .json({ message: "Invalid order details", success: false });
    }
    // calculate amount using items;
    let amount = await items.reduce(async (acc, item) => {
      const product = await Product.findById(item.product);
      return (await acc) + product.offerPrice * item.quantity;
    }, 0);

    // Add tex charfe 2%
    amount += Math.floor((amount * 2) / 100);
    await Order.create({
      userId,
      items,
      address,
      amount,
      paymentType: "COD",
      isPaid: false,
    });

    res
      .status(200)
      .json({ message: "Order Placed Successfully", success: true });
  } catch (error) {
    console.log("placeOrder error", error);
    res.status(500).json({ message: "Internal Server Error", success: false });
  }
};

export const getUserOrders = async (req, res) => {
  try {
    const userId = req.user;
    const order = await Order.find({
      userId,
      $or: [{ paymentType: "COD" }, { isPaid: true }],
    })
      .populate("items.product address")
      .sort({ createdAt: -1 });
    res.status(200).json({ order, success: true });
  } catch (error) {
    console.log("getUserOrders error", error);
    res.status(500).json({ message: "Internal Server Error", success: false });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      $or: [{ paymentType: "COD" }, { isPaid: true }],
    })
      .populate("items.product address")
      .sort({ createdAt: -1 });

    res.status(200).json({ orders, success: true });
  } catch (error) {
    console.log("getAllOrders error", error);
    res.status(500).json({ message: "Internal Server Error", success: false });
  }
};
