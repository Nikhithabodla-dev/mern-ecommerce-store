import express from "express";
import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import authUser from "../middleware/auth.js";
import adminAuth from "../middleware/adminAuth.js";

const orderRouter = express.Router();

// POST /api/order/place - customer places a Cash on Delivery order
orderRouter.post("/place", authUser, async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;

    const orderData = {
      userId,
      items,
      address,
      amount,
      paymentMethod: "COD",
      payment: false,
      date: Date.now(),
    };

    const newOrder = new orderModel(orderData);
    await newOrder.save();

    // Clear the user's cart after placing the order
    await userModel.findByIdAndUpdate(userId, { cartData: {} });

    res.json({ success: true, message: "Order placed" });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Could not place order" });
  }
});

// POST /api/order/userorders - logged-in customer's own order history
orderRouter.post("/userorders", authUser, async (req, res) => {
  try {
    const orders = await orderModel.find({ userId: req.body.userId }).sort({ date: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Could not load orders" });
  }
});

// POST /api/order/list - admin: view every order
orderRouter.post("/list", adminAuth, async (req, res) => {
  try {
    const orders = await orderModel.find({}).sort({ date: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Could not load orders" });
  }
});

// POST /api/order/status - admin: update an order's fulfillment status
orderRouter.post("/status", adminAuth, async (req, res) => {
  try {
    const { orderId, status } = req.body;
    await orderModel.findByIdAndUpdate(orderId, { status });
    res.json({ success: true, message: "Status updated" });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Could not update status" });
  }
});

export default orderRouter;
