const paymentModel = require("../models/payment.model");

module.exports.createPayment = async ({
  user,
  plan,
  billing,
  amount,
  currency = "INR",
  paymentMethod,
  paymentStatus = "Pending",
  orderId,
  paymentId,
  signature,
}) => {
  const payment = await paymentModel.create({
    user,
    plan,
    billing,
    amount,
    currency,
    paymentMethod,
    paymentStatus,
    orderId,
    paymentId,
    signature,
  });

  return payment;
};