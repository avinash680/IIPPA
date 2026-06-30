import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import {
  CreditCard,
  Wallet,
  Landmark,
  Smartphone,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

const Payment = () => {
  const { state } = useLocation();

  const [payment, setPayment] = useState("card");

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
    {
      id: "bank",
      title: "Net Banking",
      icon: <Landmark size={24} />,
    },
    {
      id: "wallet",
      title: "Wallet",
      icon: <Wallet size={24} />,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-indigo-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white">
          <h1 className="text-3xl font-bold">Secure Payment</h1>
          <p className="mt-2 text-blue-100">
            Complete your membership purchase securely.
          </p>
        </div>

        <div className="p-8">

          {/* Plan Summary */}
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 border rounded-2xl p-6 mb-8">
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
                  {state?.price}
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
                className={`flex items-center justify-between p-5 rounded-2xl border-2 cursor-pointer transition ${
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
                        : "bg-gray-100"
                    }`}
                  >
                    {item.icon}
                  </div>

                  <span className="font-semibold">
                    {item.title}
                  </span>

                </div>

                <input
                  type="radio"
                  checked={payment === item.id}
                  onChange={() => setPayment(item.id)}
                />
              </label>
            ))}

          </div>

          {/* ================= CARD ================= */}

          {payment === "card" && (
            <div className="mt-8 bg-gray-50 rounded-2xl border p-6">

              <h3 className="text-xl font-bold mb-5">
                Card Details
              </h3>

              <div className="space-y-4">

                <input
                  type="text"
                  placeholder="Card Number"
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
                    className="border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                  />

                </div>

              </div>

            </div>
          )}

          {/* ================= UPI ================= */}

          {payment === "upi" && (
            <div className="mt-8 bg-gray-50 rounded-2xl border p-6">

              <h3 className="text-xl font-bold mb-5">
                Pay using UPI
              </h3>

              <input
                type="text"
                placeholder="Enter UPI ID (example@upi)"
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <button className="mt-5 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold">
                Verify UPI
              </button>

            </div>
          )}

          {/* ================= NET BANKING ================= */}

          {payment === "bank" && (
            <div className="mt-8 bg-gray-50 rounded-2xl border p-6">

              <h3 className="text-xl font-bold mb-5">
                Choose Your Bank
              </h3>

              <select className="w-full border rounded-xl p-3">
                <option>Select Bank</option>
                <option>State Bank of India</option>
                <option>HDFC Bank</option>
                <option>ICICI Bank</option>
                <option>Axis Bank</option>
                <option>Punjab National Bank</option>
                <option>Kotak Mahindra Bank</option>
              </select>

            </div>
          )}

          {/* ================= WALLET ================= */}

          {payment === "wallet" && (
            <div className="mt-8 bg-gray-50 rounded-2xl border p-6">

              <h3 className="text-xl font-bold mb-5">
                Select Wallet
              </h3>

              <select className="w-full border rounded-xl p-3">
                <option>Choose Wallet</option>
                <option>Paytm Wallet</option>
                <option>PhonePe Wallet</option>
                <option>Amazon Pay</option>
                <option>MobiKwik</option>
              </select>

            </div>
          )}

          {/* Security */}

          <div className="mt-8 bg-green-50 rounded-2xl p-4 flex gap-3 items-center">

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

          {/* Pay Button */}

          <button className="w-full mt-8 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-indigo-700 hover:to-blue-700 text-white py-4 rounded-2xl text-lg font-bold transition-all duration-300 hover:scale-[1.02]">

            <div className="flex justify-center items-center gap-2">
              <CheckCircle2 size={22} />
              Pay {state?.price || "₹0"}
            </div>

          </button>

        </div>
      </div>
    </div>
  );
};

export default Payment;