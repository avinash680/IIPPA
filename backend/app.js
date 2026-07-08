const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const app = express();
const connectDB = require("./db/db");
const userpaymentRoutes = require("./routes/payment.route");
const userRoute = require("./routes/user.route");

connectDB();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/payments", userpaymentRoutes);
app.use("/users", userRoute);

// Error handler for invalid JSON payloads
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON payload. Please send valid JSON with Content-Type: application/json.",
    });
  }
  next(err);
});

module.exports = app;