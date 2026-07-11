import express from "express";
import userModel from "../models/userModel.js";
import authUser from "../middleware/auth.js";

const cartRouter = express.Router();

// POST /api/cart/get - fetch the logged-in user's saved cart
cartRouter.post("/get", authUser, async (req, res) => {
  try {
    const userData = await userModel.findById(req.body.userId);
    res.json({ success: true, cartData: userData.cartData });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Could not load cart" });
  }
});

// POST /api/cart/add - add an item (or increase quantity)
cartRouter.post("/add", authUser, async (req, res) => {
  try {
    const { userId, itemId, size } = req.body;
    const userData = await userModel.findById(userId);
    const cartData = userData.cartData || {};

    if (!cartData[itemId]) cartData[itemId] = {};
    cartData[itemId][size] = (cartData[itemId][size] || 0) + 1;

    await userModel.findByIdAndUpdate(userId, { cartData });
    res.json({ success: true, message: "Added to cart" });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Could not update cart" });
  }
});

// POST /api/cart/update - set an exact quantity for an item/size
cartRouter.post("/update", authUser, async (req, res) => {
  try {
    const { userId, itemId, size, quantity } = req.body;
    const userData = await userModel.findById(userId);
    const cartData = userData.cartData || {};

    if (!cartData[itemId]) cartData[itemId] = {};

    if (quantity <= 0) {
      delete cartData[itemId][size];
    } else {
      cartData[itemId][size] = quantity;
    }

    await userModel.findByIdAndUpdate(userId, { cartData });
    res.json({ success: true, message: "Cart updated" });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Could not update cart" });
  }
});

export default cartRouter;
