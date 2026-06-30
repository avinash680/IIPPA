import React, { useState } from "react";
import { CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Basic",
    monthly: "₹499",
    yearly: "₹4,999",
    color: "border-gray-300",
    button: "bg-gray-800 hover:bg-gray-900",
    features: [
      "1 User",
      "Basic Support",
      "Access to Dashboard",
      "5 Projects",
    ],
  },
  {
    name: "Pro",
    monthly: "₹999",
    yearly: "₹9,999",
    color: "border-blue-500",
    button: "bg-blue-600 hover:bg-blue-700",
    popular: true,
    features: [
      "5 Users",
      "Priority Support",
      "Unlimited Projects",
      "Analytics Dashboard",
      "API Access",
    ],
  },
  {
    name: "Enterprise",
    monthly: "₹1,999",
    yearly: "₹19,999",
    color: "border-green-500",
    button: "bg-green-600 hover:bg-green-700",
    features: [
      "Unlimited Users",
      "24/7 Premium Support",
      "Dedicated Manager",
      "Custom Features",
      "Unlimited Storage",
    ],
  },
];

const Membership = () => {
  const [billing, setBilling] = useState("monthly");

  return (
    <section className="bg-gray-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Choose Your Membership
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Select the perfect membership plan.
          </p>

          {/* Monthly / Yearly Toggle */}
          <div className="flex justify-center mt-8">
            <div className="bg-white shadow rounded-full p-1 flex">
              <button
                onClick={() => setBilling("monthly")}
                className={`px-6 py-2 rounded-full font-semibold transition ${
                  billing === "monthly"
                    ? "bg-blue-600 text-white"
                    : "text-gray-600"
                }`}
              >
                Monthly
              </button>

              <button
                onClick={() => setBilling("yearly")}
                className={`px-6 py-2 rounded-full font-semibold transition ${
                  billing === "yearly"
                    ? "bg-blue-600 text-white"
                    : "text-gray-600"
                }`}
              >
                Yearly
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-3xl shadow-lg border-2 ${plan.color} p-8 hover:shadow-2xl transition`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <h3 className="text-2xl font-bold text-center">
                {plan.name}
              </h3>

              <div className="text-center mt-6">
                <span className="text-5xl font-bold">
                  {billing === "monthly"
                    ? plan.monthly
                    : plan.yearly}
                </span>

                <span className="text-gray-500">
                  {billing === "monthly" ? "/month" : "/year"}
                </span>
              </div>

              <ul className="mt-8 space-y-4">
                {plan.features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle
                      size={20}
                      className="text-green-500"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                to="/payment"
                state={{
                  plan: plan.name,
                  billing,
                  price:
                    billing === "monthly"
                      ? plan.monthly
                      : plan.yearly,
                }}
                className={`block w-full mt-10 py-3 rounded-xl text-white font-semibold text-center ${plan.button}`}
              >
                Choose {billing === "monthly" ? "Monthly" : "Yearly"} Plan
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Membership;