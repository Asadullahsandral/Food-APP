import User from "../models/user.model.js";

export const getCart = async (req, res) => {
  try {
    const userId = req.user;
    const user = await User.findById(userId);

    if (!user) {
      return res
        .status(400)
        .json({ message: "User Not Found", success: false });
    }

    res.status(200).json({
      message: "Cart Retrieved Successfully",
      success: true,
      cartItems: user.cartItems || {},
    });
  } catch (error) {
    console.log("GetCart Error", error);
    res.status(500).json({ message: "Internal Server Error", success: false });
  }
};

export const updateCart = async (req, res) => {
  try {
    const userId = req.user;
    const { cartItems } = req.body;
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { cartItems },
      { new: true }
    );

    if (!updatedUser) {
      return res
        .status(400)
        .json({ message: "User Not Found", success: false });
    }

    res
      .status(200)
      .json({ message: "Cart Updated Successfully", success: true });
  } catch (error) {
    console.log("UpdateCart Error", error);
    res.status(500).json({ message: "Internal Server Error", success: false });
  }
};
