


import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  User,
  Briefcase,
  Target,
  Wallet,
  Award,
  ChevronLeft,
  ChevronRight,
  Check,
  Loader2,
  Plus,
  X,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Design tokens — "Case File" theme for an Intellectual Property Society.
// A registration dossier stamped and sealed, not a generic web form.
// ---------------------------------------------------------------------------
const COLORS = {
  bg: "#0F1B2D", // deep blueprint navy — outer scene
  paper: "#F7F2E4", // aged ledger paper
  paperDark: "#EDE4CB", // recessed paper (inputs, panels)
  ink: "#1E2A38", // primary ink
  inkSoft: "#5B6B7C", // secondary ink / captions
  rule: "#D8CCA9", // hairline rule on paper
  gold: "#B08A3E", // brass seal
  goldDeep: "#8C6C2E",
  maroon: "#7C3030", // wax seal red
  forest: "#3E6B4F", // registered / success
  danger: "#A23B3B",
};

const FONT_IMPORT =
  "@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Source+Serif+4:wght@400;600&family=IBM+Plex+Mono:wght@500;600&display=swap');";

const STEPS = [
  { id: 1, label: "Applicant", icon: User },
  { id: 2, label: "Professional Profile", icon: Briefcase },
  { id: 3, label: "Areas of Interest", icon: Target },
  { id: 4, label: "Fees & Oath", icon: Wallet },
  { id: 5, label: "Review & Seal", icon: Award },
];

const CATEGORIES = [
  { value: "Student", blurb: "Enrolled in a recognised institution" },
  { value: "Research", blurb: "Engaged in IP-related research" },
  { value: "Registered Patent Agent", blurb: "Holds a valid agent registration" },
  { value: "Trademark Attorney", blurb: "Practising trademark law" },
  { value: "Patent Agent", blurb: "Practising patent prosecution" },
  { value: "Individual", blurb: "General individual membership" },
  { value: "Corporate Member", blurb: "Representing an organisation" },
  { value: "Startup Founder", blurb: "Building an early-stage venture" },
  { value: "Government Officer", blurb: "Serving in a public IP office" },
  { value: "Others", blurb: "Doesn't fit the categories above" },
];

const INTEREST_TAGS = [
  "Patents",
  "Trademarks",
  "Copyrights",
  "Trade Secrets",
  "Industrial Designs",
  "Geographical Indications",
  "Plant Variety Protection",
  "IP Litigation",
];

const REGISTRATION_FEE = 6000;
const YEARLY_OPTIONS = [{ value: "5000", label: "1 Year — ₹5,000" }];

function useFileNumber() {
  return useState(
    () => `IPS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
  )[0];
}

const Member = () => {
  const fileNumber = useFileNumber();
  const [step, setStep] = useState(1);
  const [completed, setCompleted] = useState([]);
  const [customInterest, setCustomInterest] = useState("");
  const [isPaying, setIsPaying] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    address: "",
    membershipCategory: "",
    organization: "",
    occupation: "",
    interest: [],
    purpose: "",
    registrationFee: String(REGISTRATION_FEE),
    yearlySubscription: "",
    declaration: false,
  });

  const [errors, setErrors] = useState({});

  const totalFee =
    (parseInt(formData.registrationFee) || 0) + (parseInt(formData.yearlySubscription) || 0);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((s) => ({ ...s, [name]: type === "checkbox" ? checked : value }));
    setErrors((s) => ({ ...s, [name]: undefined }));
  };

  const selectCategory = (value) => {
    setFormData((s) => ({ ...s, membershipCategory: value }));
    setErrors((s) => ({ ...s, membershipCategory: undefined }));
  };

  const toggleInterest = (tag) => {
    setFormData((s) => {
      const has = s.interest.includes(tag);
      return { ...s, interest: has ? s.interest.filter((t) => t !== tag) : [...s.interest, tag] };
    });
    setErrors((s) => ({ ...s, interest: undefined }));
  };

  const addCustomInterest = () => {
    const val = customInterest.trim();
    if (!val) return;
    setFormData((s) => (s.interest.includes(val) ? s : { ...s, interest: [...s.interest, val] }));
    setCustomInterest("");
    setErrors((s) => ({ ...s, interest: undefined }));
  };

  function validateStep(current) {
    const err = {};
    if (current === 1) {
      if (!formData.fullName.trim()) err.fullName = "Full name is required.";
      if (!/^[6-9]\d{9}$/.test(formData.mobile)) err.mobile = "Enter a valid 10-digit mobile number.";
      if (!/^[\w.-]+@[\w-]+\.[a-zA-Z]{2,}$/.test(formData.email)) err.email = "Enter a valid email.";
      if (!formData.address.trim()) err.address = "Address is required.";
    }
    if (current === 2) {
      if (!formData.membershipCategory) err.membershipCategory = "Select a category.";
      if (!formData.organization.trim()) err.organization = "Organization is required.";
      if (!formData.occupation.trim()) err.occupation = "Occupation is required.";
    }
    if (current === 3) {
      if (formData.interest.length === 0) err.interest = "Choose or add at least one area of interest.";
      if (!formData.purpose.trim()) err.purpose = "Please enter your purpose for joining.";
    }
    if (current === 4) {
      if (!formData.declaration) err.declaration = "You must accept the declaration.";
    }
    return err;
  }

  const goNext = () => {
    const validation = validateStep(step);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    setCompleted((c) => Array.from(new Set([...c, step])));
    setStep((s) => Math.min(s + 1, STEPS.length));
  };

  const goBack = () => setStep((s) => Math.max(s - 1, 1));

  const jumpTo = (id) => {
    if (id === step || completed.includes(id - 1) || id < step) setStep(id);
  };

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
      const amount = totalFee * 100;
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
        key: (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_RAZORPAY_KEY) || "YOUR_RAZORPAY_KEY",
        amount: order.amount || amount,
        currency: order.currency || "INR",
        name: "Intellectual Property Society",
        description: "Membership fees",
        order_id: order.id,
        handler: async function (response) {
          await fetch("/api/payment/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ paymentResult: response, formData, order }),
          });
          setPaymentDone(true);
        },
        prefill: { name: formData.fullName, email: formData.email, contact: formData.mobile },
        theme: { color: COLORS.goldDeep },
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

  const progressPct = ((step - 1) / (STEPS.length - 1)) * 100;

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center px-4 py-10"
      style={{ background: COLORS.bg, fontFamily: "'Source Serif 4', serif" }}
    >
      <style>{`
        ${FONT_IMPORT}
        .ips-display { font-family: 'Fraunces', serif; }
        .ips-mono { font-family: 'IBM Plex Mono', monospace; letter-spacing: 0.03em; }
        .ips-input {
          background: ${COLORS.paperDark};
          border: 1px solid ${COLORS.rule};
          color: ${COLORS.ink};
        }
        .ips-input:focus {
          outline: none;
          border-color: ${COLORS.gold};
          box-shadow: 0 0 0 3px rgba(176,138,62,0.18);
        }
        @keyframes ips-stamp-in {
          0% { transform: scale(1.6) rotate(-14deg); opacity: 0; }
          60% { transform: scale(0.94) rotate(-8deg); opacity: 1; }
          100% { transform: scale(1) rotate(-8deg); opacity: 1; }
        }
        .ips-seal-stamped { animation: ips-stamp-in 0.5s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .ips-seal-stamped { animation: none; }
        }
      `}</style>

      <div
        className="w-full max-w-5xl rounded-lg overflow-hidden flex flex-col md:flex-row shadow-2xl"
        style={{ background: COLORS.paper, border: `1px solid ${COLORS.rule}` }}
      >
        {/* ---------------- Docket rail ---------------- */}
        <div
          className="md:w-64 shrink-0 p-6 flex flex-col justify-between"
          style={{ background: COLORS.ink }}
        >
          <div>
            <p className="ips-mono text-[11px] uppercase tracking-widest" style={{ color: COLORS.gold }}>
              Case File
            </p>
            <p className="ips-mono text-sm mt-1" style={{ color: "#EDE4CB" }}>
              {fileNumber}
            </p>
            <h1 className="ips-display text-xl mt-4 leading-snug" style={{ color: COLORS.paper }}>
              Intellectual Property Society
            </h1>
            <p className="text-xs mt-1" style={{ color: "#9FB0C0" }}>
              Membership Registration Docket
            </p>

            <div className="mt-8 flex md:flex-col gap-2 overflow-x-auto md:overflow-visible">
              {STEPS.map((s) => {
                const Icon = s.icon;
                const isActive = s.id === step;
                const isDone = completed.includes(s.id);
                const clickable = isDone || s.id <= step;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => clickable && jumpTo(s.id)}
                    className="flex items-center gap-3 rounded-md px-3 py-2 text-left shrink-0 transition-colors"
                    style={{
                      background: isActive ? "rgba(176,138,62,0.16)" : "transparent",
                      borderLeft: isActive ? `3px solid ${COLORS.gold}` : "3px solid transparent",
                      cursor: clickable ? "pointer" : "default",
                      opacity: clickable ? 1 : 0.45,
                    }}
                  >
                    <span
                      className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        background: isDone ? COLORS.forest : isActive ? COLORS.gold : "transparent",
                        border: isDone || isActive ? "none" : "1px solid #4A5A6B",
                      }}
                    >
                      {isDone ? (
                        <Check size={13} color="#fff" />
                      ) : (
                        <Icon size={13} color={isActive ? COLORS.ink : "#9FB0C0"} />
                      )}
                    </span>
                    <span
                      className="text-sm whitespace-nowrap"
                      style={{ color: isActive ? COLORS.paper : "#9FB0C0" }}
                    >
                      {String(s.id).padStart(2, "0")}. {s.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Wax seal signature element */}
          <div className="hidden md:flex flex-col items-center mt-10">
            <div
              className={`w-20 h-20 rounded-full flex flex-col items-center justify-center ${
                step === 5 ? "ips-seal-stamped" : ""
              }`}
              style={{
                background: step >= 5 ? COLORS.maroon : "transparent",
                border: `2px ${step >= 5 ? "solid" : "dashed"} ${step >= 5 ? COLORS.maroon : "#4A5A6B"}`,
                transform: step >= 5 ? "rotate(-8deg)" : "none",
              }}
            >
              <span
                className="ips-display text-[11px] tracking-wide"
                style={{ color: step >= 5 ? "#F2DCC4" : "#5A6B7C" }}
              >
                IPS
              </span>
              <span
                className="ips-mono text-[8px]"
                style={{ color: step >= 5 ? "#F2DCC4" : "#5A6B7C" }}
              >
                {paymentDone ? "SEALED" : "PENDING"}
              </span>
            </div>
          </div>
        </div>

        {/* ---------------- Document panel ---------------- */}
        <div className="flex-1 p-6 md:p-10">
          {/* progress line */}
          <div className="mb-8">
            <div className="h-[3px] w-full rounded-full" style={{ background: COLORS.rule }}>
              <div
                className="h-[3px] rounded-full transition-all duration-500"
                style={{ width: `${progressPct}%`, background: COLORS.gold }}
              />
            </div>
            <p className="ips-mono text-[11px] mt-2" style={{ color: COLORS.inkSoft }}>
              Step {step} of {STEPS.length}
            </p>
          </div>

          {/* STEP 1 */}
          {step === 1 && (
            <section>
              <h2 className="ips-display text-2xl" style={{ color: COLORS.ink }}>
                Applicant Details
              </h2>
              <p className="text-sm mt-1" style={{ color: COLORS.inkSoft }}>
                Who is applying for membership.
              </p>

              <div className="grid md:grid-cols-2 gap-5 mt-6">
                <Field label="Full Name *" error={errors.fullName}>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="ips-input w-full rounded-md px-4 py-3"
                  />
                </Field>
                <Field label="Mobile Number *" error={errors.mobile}>
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    className="ips-input w-full rounded-md px-4 py-3"
                  />
                </Field>
                <Field label="Email Address *" error={errors.email}>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="ips-input w-full rounded-md px-4 py-3"
                  />
                </Field>
                <Field label="Address *" error={errors.address} full>
                  <textarea
                    rows="3"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="ips-input w-full rounded-md px-4 py-3"
                  />
                </Field>
              </div>
            </section>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <section>
              <h2 className="ips-display text-2xl" style={{ color: COLORS.ink }}>
                Professional Profile
              </h2>
              <p className="text-sm mt-1" style={{ color: COLORS.inkSoft }}>
                Choose the category that best describes you.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 mt-6">
                {CATEGORIES.map((c) => {
                  const selected = formData.membershipCategory === c.value;
                  return (
                    <button
                      key={c.value}
                      type="button"
                      onClick={() => selectCategory(c.value)}
                      className="text-left rounded-md px-4 py-3 transition-all"
                      style={{
                        background: selected ? "rgba(176,138,62,0.14)" : COLORS.paperDark,
                        border: `1px solid ${selected ? COLORS.gold : COLORS.rule}`,
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm" style={{ color: COLORS.ink }}>
                          {c.value}
                        </span>
                        {selected && <Check size={15} color={COLORS.goldDeep} />}
                      </div>
                      <p className="text-xs mt-1" style={{ color: COLORS.inkSoft }}>
                        {c.blurb}
                      </p>
                    </button>
                  );
                })}
              </div>
              {errors.membershipCategory && <ErrorText>{errors.membershipCategory}</ErrorText>}

              <div className="grid md:grid-cols-2 gap-5 mt-6">
                <Field label="Organization / Institution *" error={errors.organization}>
                  <input
                    type="text"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    className="ips-input w-full rounded-md px-4 py-3"
                  />
                </Field>
                <Field label="Occupation *" error={errors.occupation}>
                  <input
                    type="text"
                    name="occupation"
                    value={formData.occupation}
                    onChange={handleChange}
                    className="ips-input w-full rounded-md px-4 py-3"
                  />
                </Field>
              </div>
            </section>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <section>
              <h2 className="ips-display text-2xl" style={{ color: COLORS.ink }}>
                Areas of Interest
              </h2>
              <p className="text-sm mt-1" style={{ color: COLORS.inkSoft }}>
                Tap all that apply, or add your own.
              </p>

              <div className="flex flex-wrap gap-2 mt-5">
                {INTEREST_TAGS.map((tag) => {
                  const active = formData.interest.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleInterest(tag)}
                      className="rounded-full px-4 py-2 text-sm transition-all"
                      style={{
                        background: active ? COLORS.ink : COLORS.paperDark,
                        color: active ? COLORS.paper : COLORS.ink,
                        border: `1px solid ${active ? COLORS.ink : COLORS.rule}`,
                      }}
                    >
                      {tag}
                    </button>
                  );
                })}
                {formData.interest
                  .filter((t) => !INTEREST_TAGS.includes(t))
                  .map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleInterest(tag)}
                      className="rounded-full pl-4 pr-2 py-2 text-sm flex items-center gap-1"
                      style={{ background: COLORS.ink, color: COLORS.paper, border: `1px solid ${COLORS.ink}` }}
                    >
                      {tag} <X size={13} />
                    </button>
                  ))}
              </div>

              <div className="flex gap-2 mt-4">
                <input
                  type="text"
                  value={customInterest}
                  onChange={(e) => setCustomInterest(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addCustomInterest())}
                  placeholder="Add another area of interest"
                  className="ips-input flex-1 rounded-md px-4 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={addCustomInterest}
                  className="rounded-md px-4 flex items-center gap-1 text-sm font-medium"
                  style={{ background: COLORS.paperDark, border: `1px solid ${COLORS.rule}`, color: COLORS.ink }}
                >
                  <Plus size={14} /> Add
                </button>
              </div>
              {errors.interest && <ErrorText>{errors.interest}</ErrorText>}

              <div className="mt-6">
                <Field label="Purpose of Joining *" error={errors.purpose}>
                  <textarea
                    rows="4"
                    name="purpose"
                    maxLength={500}
                    value={formData.purpose}
                    onChange={handleChange}
                    className="ips-input w-full rounded-md px-4 py-3"
                  />
                </Field>
                <p className="ips-mono text-[11px] text-right" style={{ color: COLORS.inkSoft }}>
                  {formData.purpose.length}/500
                </p>
              </div>
            </section>
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <section>
              <h2 className="ips-display text-2xl" style={{ color: COLORS.ink }}>
                Fees &amp; Oath
              </h2>
              <p className="text-sm mt-1" style={{ color: COLORS.inkSoft }}>
                Confirm your subscription and sign the declaration.
              </p>

              <div className="mt-6">
                <Field label="Registration Fee">
                  <div
                    className="w-full rounded-md px-4 py-3 ips-mono"
                    style={{ background: COLORS.paperDark, border: `1px solid ${COLORS.rule}`, color: COLORS.ink }}
                  >
                    ₹{REGISTRATION_FEE.toLocaleString("en-IN")} (one-time)
                  </div>
                </Field>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 mt-4">
                <label
                  className="rounded-md px-4 py-3 cursor-pointer flex items-center justify-between"
                  style={{
                    background: !formData.yearlySubscription ? "rgba(176,138,62,0.14)" : COLORS.paperDark,
                    border: `1px solid ${!formData.yearlySubscription ? COLORS.gold : COLORS.rule}`,
                  }}
                >
                  <span className="text-sm" style={{ color: COLORS.ink }}>No subscription yet</span>
                  <input
                    type="radio"
                    name="yearlySubscription"
                    value=""
                    checked={!formData.yearlySubscription}
                    onChange={handleChange}
                    className="accent-current"
                  />
                </label>
                {YEARLY_OPTIONS.map((opt) => (
                  <label
                    key={opt.value}
                    className="rounded-md px-4 py-3 cursor-pointer flex items-center justify-between"
                    style={{
                      background: formData.yearlySubscription === opt.value ? "rgba(176,138,62,0.14)" : COLORS.paperDark,
                      border: `1px solid ${formData.yearlySubscription === opt.value ? COLORS.gold : COLORS.rule}`,
                    }}
                  >
                    <span className="text-sm" style={{ color: COLORS.ink }}>{opt.label}</span>
                    <input
                      type="radio"
                      name="yearlySubscription"
                      value={opt.value}
                      checked={formData.yearlySubscription === opt.value}
                      onChange={handleChange}
                    />
                  </label>
                ))}
              </div>

              <label className="flex items-start gap-3 mt-6 cursor-pointer">
                <input
                  type="checkbox"
                  name="declaration"
                  checked={formData.declaration}
                  onChange={handleChange}
                  className="mt-1"
                />
                <p className="text-sm" style={{ color: COLORS.ink }}>
                  I hereby declare that the information provided by me is true and correct. I agree to
                  abide by the rules and regulations of the Intellectual Property Society.
                </p>
              </label>
              {errors.declaration && <ErrorText>{errors.declaration}</ErrorText>}
            </section>
          )}

          {/* STEP 5 */}
          {step === 5 && (
            <section>
              <h2 className="ips-display text-2xl" style={{ color: COLORS.ink }}>
                Review &amp; Seal
              </h2>
              <p className="text-sm mt-1" style={{ color: COLORS.inkSoft }}>
                Confirm the docket before it is sealed and registered.
              </p>

              {!paymentDone ? (
                <>
                  <div
                    className="mt-6 rounded-md divide-y"
                    style={{ border: `1px solid ${COLORS.rule}`, background: COLORS.paperDark }}
                  >
                    <SummaryRow label="Full Name" value={formData.fullName} />
                    <SummaryRow label="Mobile" value={formData.mobile} />
                    <SummaryRow label="Email" value={formData.email} />
                    <SummaryRow label="Category" value={formData.membershipCategory} />
                    <SummaryRow label="Organization" value={formData.organization} />
                    <SummaryRow label="Occupation" value={formData.occupation} />
                    <SummaryRow label="Interests" value={formData.interest.join(", ")} />
                    <SummaryRow label="Purpose" value={formData.purpose} />
                  </div>

                  <div
                    className="mt-4 rounded-md px-5 py-4 flex items-center justify-between"
                    style={{ background: COLORS.ink }}
                  >
                    <span className="text-sm" style={{ color: "#CBD5C0" }}>Total payable</span>
                    <span className="ips-mono text-xl font-semibold" style={{ color: COLORS.gold }}>
                      ₹{totalFee.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handlePay}
                    disabled={isPaying}
                    className="w-full mt-5 rounded-md py-4 font-semibold flex items-center justify-center gap-2 transition-opacity"
                    style={{ background: COLORS.maroon, color: "#F7ECE0", opacity: isPaying ? 0.7 : 1 }}
                  >
                    {isPaying ? (
                      <>
                        <Loader2 size={18} className="animate-spin" /> Processing…
                      </>
                    ) : (
                      `Seal & Pay ₹${totalFee.toLocaleString("en-IN")}`
                    )}
                  </button>
                </>
              ) : (
                <div className="mt-8 flex flex-col items-center text-center">
                  <div
                    className="w-24 h-24 rounded-full flex flex-col items-center justify-center ips-seal-stamped"
                    style={{ background: COLORS.forest, transform: "rotate(-6deg)" }}
                  >
                    <span className="ips-display text-xs text-white">REGISTERED</span>
                    <Check size={18} color="#fff" className="mt-1" />
                  </div>
                  <h3 className="ips-display text-xl mt-5" style={{ color: COLORS.ink }}>
                    Membership Sealed
                  </h3>
                  <p className="ips-mono text-sm mt-1" style={{ color: COLORS.inkSoft }}>
                    File {fileNumber}
                  </p>
                  <Link
                    to="/membersummery"
                    className="mt-6 rounded-md px-6 py-3 font-semibold"
                    style={{ background: COLORS.ink, color: COLORS.paper }}
                  >
                    View Membership Summary
                  </Link>
                </div>
              )}
            </section>
          )}

          {/* ---------------- Nav + fee ticker ---------------- */}
          {!(step === 5 && paymentDone) && (
            <div className="mt-8 pt-5 flex items-center justify-between" style={{ borderTop: `1px solid ${COLORS.rule}` }}>
              <button
                type="button"
                onClick={goBack}
                disabled={step === 1}
                className="flex items-center gap-1 text-sm font-medium disabled:opacity-30"
                style={{ color: COLORS.ink }}
              >
                <ChevronLeft size={16} /> Back
              </button>

              <div className="text-right">
                <p className="ips-mono text-[11px]" style={{ color: COLORS.inkSoft }}>Running total</p>
                <p className="ips-mono text-base font-semibold" style={{ color: COLORS.goldDeep }}>
                  ₹{totalFee.toLocaleString("en-IN")}
                </p>
              </div>

              {step < 5 && (
                <button
                  type="button"
                  onClick={goNext}
                  className="flex items-center gap-1 rounded-md px-5 py-2.5 text-sm font-semibold"
                  style={{ background: COLORS.ink, color: COLORS.paper }}
                >
                  Next <ChevronRight size={16} />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

function Field({ label, error, children, full }) {
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <label className="text-sm font-semibold block mb-2" style={{ color: "#1E2A38" }}>
        {label}
      </label>
      {children}
      {error && <ErrorText>{error}</ErrorText>}
    </div>
  );
}

function ErrorText({ children }) {
  return (
    <p className="text-xs mt-1" style={{ color: COLORS.danger }}>
      {children}
    </p>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex justify-between gap-4 px-5 py-3">
      <span className="text-xs uppercase tracking-wide shrink-0" style={{ color: COLORS.inkSoft }}>
        {label}
      </span>
      <span className="text-sm text-right" style={{ color: COLORS.ink }}>
        {value || "—"}
      </span>
    </div>
  );
}

export default Member;