import Product from "../models/product.model.js";

export const addProduct = async (req, res) => {
  try {
    const { name, description, price, category, offerPrice } = req.body;
    // const image = req.file ? req.file.path : "";
    const image = req.files?.map((file) => file.filename);

    // Check for required fields
    if (!name || !description || !price || !category || !offerPrice) {
      return res.status(400).json({ message: "All Fields are Required" });
    }

    // Create the product
    await Product.create({
      name,
      description,
      price,
      category,
      offerPrice,
      image: image,
    });

    // Send success response
    return res
      .status(200)
      .json({ message: "Product Added Successfully", success: true });
  } catch (error) {
    console.log("Add Product Error", error);
    return res
      .status(500)
      .json({ message: "Internal Server Error", success: false });
  }
};

export const getProduct = async (req, res) => {
  try {
    const products = await Product.find({}).sort({ createAt: -1 });
    res.status(200).json({ products, success: true });
  } catch (error) {
    console.log("get Product Error", error);
    res.status(500).json({ message: "Internal Server Errro", success: false });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.body;
    const productById = await Product.findById({ id });
    if (!productById) {
      return res
        .status(404)
        .json({ message: "Product Not Found", success: false });
    }
    res.status(200).json({ productById, success: true });
  } catch (error) {
    console.log("get ProductById Error", error);
    res.status(500).json({ message: "Internal Server Errro", success: false });
  }
};

export const changeStock = async (req, res) => {
  try {
    const { id, inStock } = req.body;

    const product = await Product.findByIdAndUpdate(
      id,
      { inStock },
      { new: true }
    );

    if (!product) {
      return res
        .status(404)
        .json({ message: "Product Not Found", success: false });
    }
    res
      .status(200)
      .json({ message: "Stock Updated Successfully", product, success: true });
  } catch (error) {
    console.log("changeStock Error", error);
    res.status(500).json({ message: "Internal Server Errro", success: false });
  }
};
