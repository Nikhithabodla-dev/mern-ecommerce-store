import express from "express";
import productModel from "../models/productModel.js";
import upload from "../middleware/multer.js";
import adminAuth from "../middleware/adminAuth.js";

const productRouter = express.Router();

// GET /api/product/list - anyone can view the catalog
productRouter.get("/list", async (req, res) => {
  try {
    const products = await productModel.find({});
    res.json({ success: true, products });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Could not load products" });
  }
});

// GET /api/product/single/:id
productRouter.get("/single/:id", async (req, res) => {
  try {
    const product = await productModel.findById(req.params.id);
    if (!product) {
      return res.json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, product });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Could not load product" });
  }
});

// POST /api/product/add - admin only, up to 4 images
productRouter.post(
  "/add",
  adminAuth,
  upload.fields([
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const { name, description, price, category, sizes, bestseller } = req.body;

      const images = ["image1", "image2", "image3", "image4"]
        .map((key) => req.files?.[key]?.[0])
        .filter((item) => item !== undefined);

      const imagesUrl = images.map((file) => `/uploads/${file.filename}`);

      const product = new productModel({
        name,
        description,
        price: Number(price),
        category,
        sizes: JSON.parse(sizes),
        bestseller: bestseller === "true",
        image: imagesUrl,
        date: Date.now(),
      });

      await product.save();
      res.json({ success: true, message: "Product added" });
    } catch (error) {
      console.error(error);
      res.json({ success: false, message: "Could not add product" });
    }
  }
);

// POST /api/product/remove - admin only
productRouter.post("/remove", adminAuth, async (req, res) => {
  try {
    await productModel.findByIdAndDelete(req.body.id);
    res.json({ success: true, message: "Product removed" });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Could not remove product" });
  }
});

export default productRouter;
