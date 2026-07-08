import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const MemberSummery = () => {
	const { state } = useLocation();
	const navigate = useNavigate();
	const data = state || {};
	const [isPaying, setIsPaying] = useState(false);

	const registrationFee = parseInt(data.registrationFee || "0") || 0;
	const yearly = parseInt(data.yearlySubscription || "0") || 0;
	const total = registrationFee + yearly;

	function loadRazorpayScript() {
		return new Promise((resolve) => {
			if (document.getElementById("razorpay-script")) return resolve(true);
			const script = document.createElement("script");
			script.id = "razorpay-script";
			script.src = "https://checkout.razorpay.com/v1/checkout.js";
			script.onload = () => resolve(true);
			script.onerror = () => resolve(false);
			document.body.appendChild(script);
		});
	}

	async function handlePay() {
		setIsPaying(true);
		try {
			const amount = total * 100; // paise
			const res = await fetch("/api/payment/create-order", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ amount }),
			});
			if (!res.ok) throw new Error("Failed to create order");
			const order = await res.json();

			const ok = await loadRazorpayScript();
			if (!ok) throw new Error("Razorpay SDK failed to load");

			const options = {
				key: import.meta.env.VITE_RAZORPAY_KEY || "YOUR_RAZORPAY_KEY",
				amount: order.amount || amount,
				currency: order.currency || "INR",
				name: "Intellectual Property Society",
				description: "Membership fees",
				order_id: order.id,
				handler: async function (response) {
					await fetch("/api/payment/verify", {
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({ paymentResult: response, formData: data, order }),
					});
					alert("Payment successful. Thank you for joining!");
					navigate("/", { replace: true });
				},
				prefill: {
					name: data.fullName || "",
					email: data.email || "",
					contact: data.mobile || "",
				},
				theme: { color: "#2563eb" },
			};

			const rzp = new window.Razorpay(options);
			rzp.open();
		} catch (err) {
			console.error(err);
			alert("Payment initiation failed: " + (err.message || err));
		} finally {
			setIsPaying(false);
		}
	}

	if (!state) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="max-w-xl w-full bg-white p-8 rounded-lg shadow">
					<p className="text-center">No membership data found. Please fill the membership form first.</p>
					<div className="mt-4">
						<button onClick={() => navigate("/becom-member/member") } className="w-full bg-blue-700 text-white py-2 rounded">Go to Form</button>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-slate-50 py-10 px-4">
			<div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-6">
				<h2 className="text-2xl font-bold mb-4">Membership Summary</h2>

				<div className="grid grid-cols-1 gap-3 text-sm text-gray-700">
					<div><strong>Name:</strong> {data.fullName}</div>
					<div><strong>Mobile:</strong> {data.mobile}</div>
					<div><strong>Email:</strong> {data.email}</div>
					<div><strong>Category:</strong> {data.membershipCategory}</div>
					<div><strong>Organization:</strong> {data.organization}</div>
					<div><strong>Occupation:</strong> {data.occupation}</div>
					<div><strong>Interest:</strong> {data.interest}</div>
					<div><strong>Purpose:</strong> {data.purpose}</div>
				</div>

				<div className="mt-6 p-4 bg-gray-50 rounded border">
					<div className="flex justify-between"><span>Registration Fee</span><span>₹{registrationFee}</span></div>
					<div className="flex justify-between mt-2"><span>Subscription</span><span>₹{yearly}</span></div>
					<div className="flex justify-between mt-3 border-t pt-3"><strong>Total</strong><strong>₹{total}</strong></div>
				</div>

				<div className="mt-6 grid grid-cols-2 gap-3">
					<button onClick={() => navigate(-1)} className="py-3 border rounded">Edit</button>
					<button onClick={handlePay} disabled={isPaying} className="py-3 bg-blue-700 text-white rounded">{isPaying ? 'Processing...' : `Pay ₹${total}`}</button>
				</div>
			</div>
		</div>
	);
};

export default MemberSummery;

