import jwt from "jsonwebtoken";

// Protects admin-only routes (add/remove product, view all orders, update status)
const adminAuth = async (req, res, next) => {
  try {
    const { token } = req.headers;
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorized, admin login required",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.email !== process.env.ADMIN_EMAIL) {
      return res.status(401).json({ success: false, message: "Not authorized as admin" });
    }

    next();
  } catch (error) {
    res.status(401).json({ success: false, message: "Invalid or expired admin token" });
  }
};

export default adminAuth;
