const express = require("express");
const { authUser } = require("../middlewares/auth.middleware");

const router = express.Router();

const {
  createOrder,
  verifyPayment,
  getAllPayments,
  getPaymentById,
} = require("../Controllers/payment.controller");

router.post("/create-order", authUser, createOrder);
router.post("/verify-payment", authUser, verifyPayment);
router.get("/my-payments", authUser, getAllPayments);
router.get("/", authUser, getAllPayments);
router.get("/:id", authUser, getPaymentById);

module.exports = router;