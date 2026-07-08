import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import axios from "axios";
import {
  CreditCard,
  Smartphone,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

const Payment = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [payment, setPayment] = useState("card");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const { isLoggedIn } = useAuth();
  const plan = state?.plan || "Membership";
  const billing = state?.billing || "monthly";
  const price = Number((state?.price || "0").replace(/[^0-9.]/g, ""));
  const formattedPrice = state?.price || "₹0";

  useEffect(() => {
    if (!state?.plan || !state?.price) {
      navigate("/membership");
      return;
    }
    if (!isLoggedIn) {
      navigate("/login");
    }
  }, [state, navigate, isLoggedIn]);

  const methods = [
    {
      id: "card",
      title: "Credit / Debit Card",
      icon: <CreditCard size={24} />,
    },
    {
      id: "upi",
      title: "UPI",
      icon: <Smartphone size={24} />,
    },
  ];

  const loadRazorpayScript = () => {
    return new Promise((resolve, reject) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => reject(new Error("Razorpay SDK failed to load."));
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    setError("");
    setLoading(true);

    try {
      await loadRazorpayScript();

      // Check if user is logged in via auth context
      if (!isLoggedIn) {
        setError("You must be logged in to complete the payment.");
        setLoading(false);
        navigate("/login");
        return;
      }

      let token = localStorage.getItem("token");
      if (!token || token === "undefined" || token === "null") {
        localStorage.removeItem("token");
        setError("Session expired. Please login again.");
        setLoading(false);
        navigate("/login");
        return;
      }

      token = token.trim();
      if (token.toLowerCase().startsWith("bearer ")) {
        token = token.slice(7).trim();
      }
      const jwtPattern = /^[A-Za-z0-9_\-]+\.[A-Za-z0-9_\-]+\.[A-Za-z0-9_\-=]+$/;
      if (!jwtPattern.test(token)) {
        localStorage.removeItem("token");
        setError("Session expired. Please login again.");
        setLoading(false);
        navigate("/login");
        return;
      }

      const response = await axios.post(
        "http://localhost:8080/payments/create-order",
        {
          plan,
          billing,
          amount: price,
          paymentMethod: payment,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const data = response.data;
      if (!data?.order) {
        throw new Error(data?.message || "Unable to create order.");
      }
      if (!data?.key) {
        throw new Error("Razorpay key not provided by the server.");
      }

      const options = {
        key: data.key,
        amount: data.order.amount,
        currency: data.order.currency,
        name: "International IP Practitioners Association",
        description: `${plan} ${billing} membership`,
        order_id: data.order.id,
        handler: async function (paymentResult) {
          try {
            const verifyResponse = await axios.post(
              "http://localhost:8080/payments/verify-payment",
              {
                razorpay_order_id: paymentResult.razorpay_order_id,
                razorpay_payment_id: paymentResult.razorpay_payment_id,
                razorpay_signature: paymentResult.razorpay_signature,
              },
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                  "Content-Type": "application/json",
                },
              }
            );

            if (verifyResponse.data?.success) {
              setSuccess(true);
              setSuccessMessage("✓ Payment successful! Your membership has been activated.");
              setTimeout(() => navigate("/membership"), 2000);
            } else {
              setError(verifyResponse.data?.message || "Payment verification failed.");
            }
          } catch (verifyError) {
            setError(verifyError.response?.data?.message || verifyError.message || "Verification failed.");
          }
        },
        prefill: {
          name: "",
          email: "",
        },
        theme: {
          color: "#2563eb",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.response?.data?.error || err.message || "Payment failed.";
      setError(errorMessage);
      setLoading(false);

      // If unauthorized, redirect to login
      if (err.response?.status === 401) {
        setTimeout(() => navigate("/login"), 2000);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-100 via-white to-indigo-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-linear-to-r from-blue-600 to-indigo-600 p-8 text-white">
          <h1 className="text-3xl font-bold">Secure Payment</h1>
          <p className="mt-2 text-blue-100">
            Complete your membership purchase securely.
          </p>
        </div>

        <div className="p-8">
          {/* Plan Summary */}
          <div className="bg-linear-to-r from-gray-50 to-blue-50 border rounded-2xl p-6 mb-8">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">
                  {state?.plan || "Membership"}
                </h2>

                <p className="text-gray-500 capitalize">
                  {state?.billing} Plan
                </p>
              </div>

              <div className="text-right">
                <p className="text-3xl font-bold text-blue-600">
                  {state?.price || "₹0"}
                </p>

                <p className="text-sm text-gray-500">
                  Total Amount
                </p>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <h3 className="text-xl font-bold mb-4">
            Select Payment Method
          </h3>

          <div className="space-y-4">
            {methods.map((item) => (
              <label
                key={item.id}
                className={`flex items-center justify-between p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                  payment === item.id
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200 hover:border-blue-300"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`p-3 rounded-xl ${
                      payment === item.id
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {item.icon}
                  </div>

                  <span className="font-semibold text-gray-800">
                    {item.title}
                  </span>
                </div>

                <input
                  type="radio"
                  name="payment"
                  checked={payment === item.id}
                  onChange={() => setPayment(item.id)}
                />
              </label>
            ))}
          </div>

          {/* Card Payment */}
          {payment === "card" && (
            <div className="mt-8 bg-gray-50 rounded-2xl border p-6">
              <h3 className="text-xl font-bold mb-5">
                Card Details
              </h3>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                />

                <input
                  type="text"
                  placeholder="Card Holder Name"
                  className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                />

                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                  />

                  <input
                    type="password"
                    placeholder="CVV"
                    maxLength={3}
                    className="border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* UPI Payment */}
          {payment === "upi" && (
            <div className="mt-8 bg-gray-50 rounded-2xl border p-6">
              <h3 className="text-xl font-bold mb-5">
                Pay Using UPI
              </h3>

              <input
                type="text"
                placeholder="example@upi"
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <button
                type="button"
                className="mt-5 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition"
              >
                Verify UPI
              </button>
            </div>
          )}

          {/* Security */}
          <div className="mt-8 bg-green-50 rounded-2xl p-4 flex items-center gap-3">
            <ShieldCheck className="text-green-600" size={30} />

            <div>
              <h4 className="font-bold text-green-700">
                Secure Payment
              </h4>

              <p className="text-sm text-green-600">
                Your payment is protected with 256-bit SSL encryption.
              </p>
            </div>
          </div>

          {error && (
            <div className="mt-6 rounded-2xl bg-red-100 border border-red-200 p-4 text-red-800">
              {error}
            </div>
          )}

          {successMessage && (
            <div className="mt-6 rounded-2xl bg-green-100 border border-green-200 p-4 text-green-800 font-semibold">
              {successMessage}
            </div>
          )}

          {success && (
            <div className="mt-6 rounded-2xl bg-green-100 border border-green-200 p-4 text-green-800">
              Payment completed successfully.
            </div>
          )}

          <button
            onClick={handlePayment}
            disabled={loading}
            className="w-full mt-8 bg-linear-to-r from-blue-600 to-indigo-600 hover:from-indigo-700 hover:to-blue-700 text-white py-4 rounded-2xl text-lg font-bold transition-all duration-300 hover:scale-[1.02] shadow-lg disabled:opacity-60"
          >
            <div className="flex justify-center items-center gap-2">
              <CheckCircle2 size={22} />
              {loading ? "Processing..." : `Pay ${formattedPrice}`}
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Payment;