const Razorpay = require("razorpay");
const crypto = require("crypto");
const nodemailer = require("nodemailer");
const Payment = require("../models/payment.model");

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

const getErrorMessage = (error) => {
  if (!error) return "Internal server error.";
  if (typeof error === "string") return error;
  if (error.message) return error.message;
  if (error.error?.description) return error.error.description;
  if (error.description) return error.description;
  try {
    return JSON.stringify(error);
  } catch {
    return String(error);
  }
};

exports.createOrder = async (req, res) => {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Request body is missing. Send JSON with Content-Type: application/json.",
      });
    }

    const { amount, plan = "Membership", billing = "monthly", paymentMethod = "card" } = req.body;
    const parsedAmount = Number(amount);

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Valid amount is required.",
      });
    }

    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      return res.status(500).json({
        success: false,
        message: "Razorpay credentials are not configured on the server.",
      });
    }

    const options = {
      amount: Math.round(parsedAmount * 100),
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
      notes: {
        plan,
        billing,
        paymentMethod,
      },
    };

    const order = await razorpay.orders.create(options);

    const paymentRecord = await Payment.create({
      user: req.user._id,
      plan,
      billing,
      amount: parsedAmount,
      currency: "INR",
      paymentMethod,
      paymentStatus: "Pending",
      orderId: order.id,
      receipt: order.receipt,
    });

    res.status(200).json({
      success: true,
      key: process.env.RAZORPAY_KEY_ID,
      order,
      payment: paymentRecord,
    });
  } catch (error) {
    console.error("createOrder error:", error);
    res.status(500).json({
      success: false,
      message: getErrorMessage(error),
    });
  }
};

exports.verifyPayment = async (req, res) => {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Request body is missing. Send JSON with Content-Type: application/json.",
      });
    }

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      fullName,
      phone,
      email,
      appointmentDate,
      clinic,
      message,
    } = req.body;

    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    let paymentRecord = await Payment.findOne({ orderId: razorpay_order_id, user: req.user._id });

    if (expectedSignature !== razorpay_signature) {
      if (paymentRecord) {
        paymentRecord.paymentStatus = "Failed";
        await paymentRecord.save();
      }

      return res.status(400).json({
        success: false,
        message: "Payment verification failed",
      });
    }

    if (!paymentRecord) {
      paymentRecord = await Payment.create({
        user: req.user._id,
        plan: "Membership",
        billing: "monthly",
        amount: 0,
        currency: "INR",
        paymentMethod: "card",
        paymentStatus: "Success",
        orderId: razorpay_order_id,
        paymentId: razorpay_payment_id,
        signature: razorpay_signature,
      });
    } else {
      paymentRecord.paymentStatus = "Success";
      paymentRecord.paymentId = razorpay_payment_id;
      paymentRecord.signature = razorpay_signature;
      paymentRecord.transactionDate = new Date();
      await paymentRecord.save();
    }

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.ADMIN_EMAIL,
        subject: "New Membership Payment",
        html: `
          <h2>New Payment</h2>
          <p><strong>Name:</strong> ${fullName || "N/A"}</p>
          <p><strong>Phone:</strong> ${phone || "N/A"}</p>
          <p><strong>Email:</strong> ${email || "N/A"}</p>
          <p><strong>Date:</strong> ${appointmentDate || "N/A"}</p>
          <p><strong>Clinic:</strong> ${clinic || "N/A"}</p>
          <p><strong>Message:</strong> ${message || "N/A"}</p>
          <p><strong>Payment ID:</strong> ${razorpay_payment_id}</p>
        `,
      });

      if (email) {
        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: email,
          subject: "Payment Confirmed",
          html: `
            <h2>Payment Confirmed</h2>
            <p>Hello <b>${fullName || "there"}</b>,</p>
            <p>Your payment has been received successfully.</p>
            <p><strong>Payment ID:</strong> ${razorpay_payment_id}</p>
          `,
        });
      }
    }

    res.status(200).json({
      success: true,
      message: "Payment verified successfully",
      payment: paymentRecord,
    });
  } catch (error) {
    console.error("verifyPayment error:", error);
    res.status(500).json({
      success: false,
      message: getErrorMessage(error),
    });
  }
};

exports.getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, payments });
  } catch (error) {
    console.error("getAllPayments error:", error);
    res.status(500).json({ success: false, message: error?.message || String(error) || "Internal server error." });
  }
};

exports.getPaymentById = async (req, res) => {
  try {
    const payment = await Payment.findOne({ _id: req.params.id, user: req.user._id });
    if (!payment) {
      return res.status(404).json({ success: false, message: "Payment not found" });
    }

    res.status(200).json({ success: true, payment });
  } catch (error) {
    console.error("getPaymentById error:", error);
    res.status(500).json({ success: false, message: error?.message || String(error) || "Internal server error." });
  }
};