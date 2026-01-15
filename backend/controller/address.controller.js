import Address from "../models/address.model.js";

export const addAddress = async (req, res) => {
  try {
    const userId = req.user;
    const { address } = req.body;

    await Address.create({ ...address, userId });
    res
      .status(200)
      .json({ message: "Address Added Successfully", success: true });
  } catch (error) {
    console.log("addAddress error", error);
    res.status(500).json({ message: "Internal Server Error", success: false });
  }
};

export const getAddress = async (req, res) => {
  try {
    const userId = req.user;

    const addresses = await Address.find({ userId }).sort({ createdAt: -1 });
    res.status(200).json({ addresses, success: true });
  } catch (error) {
    console.log("getAddress error", error);
    res.status(500).json({ message: "Internal Server Error", success: false });
  }
};
