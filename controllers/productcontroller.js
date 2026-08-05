const Product=require('../models/productmodel')

// Add Product (Admin only)
const addProduct = async (req, res) => {
  try {
    const pname = String(req.body.pname || '').trim();
    const category = String(req.body.category || '').trim();
    const price = Number(req.body.price);
    const stock = Number(req.body.stock);

    if (!pname || !category || !Number.isFinite(price) || price < 0 || !Number.isInteger(stock) || stock < 0) {
      return res.status(400).json({ message: "Enter a valid name, category, price and stock" });
    }

    const product = await Product.create({ pname, price, category, stock });
    res.status(201).json({ message: "Product added", product });

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get All Products
const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get Products by Category
const getProductsByCategory = async (req, res) => {
  try {
    const category = req.params.category;
    const products = await Product.find({ category });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update Product (Admin only)
const updateProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const update = {
      pname: String(req.body.pname || '').trim(),
      category: String(req.body.category || '').trim(),
      price: Number(req.body.price),
      stock: Number(req.body.stock),
    };
    if (!update.pname || !update.category || !Number.isFinite(update.price) || update.price < 0 || !Number.isInteger(update.stock) || update.stock < 0) {
      return res.status(400).json({ message: "Enter valid product details" });
    }
    const updated = await Product.findByIdAndUpdate(id, update, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product updated", updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete Product (Admin only)
const deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;
    await Product.findByIdAndDelete(id);
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
module.exports={addProduct,updateProduct,deleteProduct,getProductsByCategory,getProducts}
