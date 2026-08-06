import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Building2,
  CalendarDays,
  BadgeCheck,
  Pencil,
  Camera,
  Shield,
  KeyRound,
  Bell,
  Save,
  X,
} from "lucide-react";

// Swap this out for your real user data (e.g. from useAuth()).
const DEFAULT_USER = {
  firstName: "Ritika",
  lastName: "Sharma",
  email: "ritika.sharma@example.com",
  phone: "+91 98765 43210",
  location: "Ludhiana, Punjab, India",
  designation: "Patent Attorney",
  organization: "Sharma & Associates IP Law",
  memberSince: "March 2022",
  membershipTier: "Fellow Member",
  memberId: "IIPPS-2022-00417",
  bio: "Registered patent attorney specializing in pharmaceutical and biotech IP prosecution across India, the US, and the EPO. Frequent speaker at IIPPS regional chapters.",
  specializations: ["Patent Prosecution", "Trademark Litigation", "IP Licensing", "Biotech & Pharma"],
};

const TABS = [
  { key: "overview", label: "Overview", icon: Briefcase },
  { key: "membership", label: "Membership", icon: BadgeCheck },
  { key: "security", label: "Security", icon: Shield },
];

const Profile = ({ user = DEFAULT_USER }) => {
  const [activeTab, setActiveTab] = useState("overview");
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(user);

  const fullName = `${form.firstName} ${form.lastName}`.trim();
  const initials = `${form.firstName?.[0] || ""}${form.lastName?.[0] || ""}`.toUpperCase();

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSave = () => {
    // Wire this up to your update-profile API call.
    setEditing(false);
  };

  const handleCancel = () => {
    setForm(user);
    setEditing(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-5xl px-5 py-10">

        {/* Cover + identity card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div
            className="relative h-36 sm:h-44"
            style={{
              backgroundImage:
                "linear-gradient(120deg, #1d4ed8 0%, #2563eb 45%, #1e3a8a 100%)",
            }}
          >
            {/* Subtle seal/rosette pattern to nod to a certifying-body identity */}
            <svg
              className="absolute -right-6 -top-6 h-48 w-48 opacity-15"
              viewBox="0 0 200 200"
              fill="none"
            >
              <circle cx="100" cy="100" r="90" stroke="white" strokeWidth="2" />
              <circle cx="100" cy="100" r="70" stroke="white" strokeWidth="1.5" />
              {Array.from({ length: 24 }).map((_, i) => {
                const angle = (i * 360) / 24;
                return (
                  <line
                    key={i}
                    x1="100"
                    y1="10"
                    x2="100"
                    y2="24"
                    stroke="white"
                    strokeWidth="2"
                    transform={`rotate(${angle} 100 100)`}
                  />
                );
              })}
            </svg>
          </div>

          <div className="relative px-6 pb-6 sm:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="-mt-12 flex items-end gap-4">
                <div className="relative">
                  <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-blue-600 text-2xl font-bold text-white shadow-md">
                    {initials || <BadgeCheck size={32} />}
                  </div>
                  {editing && (
                    <button
                      type="button"
                      className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm hover:text-blue-600"
                      title="Change photo"
                    >
                      <Camera size={15} />
                    </button>
                  )}
                </div>
                <div className="pb-1">
                  <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
                    {fullName || "Your Name"}
                  </h1>
                  <p className="text-sm text-slate-500">{form.designation}</p>
                </div>
              </div>

              <div className="flex gap-2 pb-1">
                {editing ? (
                  <>
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                    >
                      <Save size={15} />
                      Save
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                    >
                      <X size={15} />
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setEditing(true)}
                    className="flex items-center gap-1.5 rounded-full border border-blue-600 px-4 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
                  >
                    <Pencil size={15} />
                    Edit Profile
                  </button>
                )}
              </div>
            </div>

            {/* Quick facts row */}
            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-100 pt-5 text-sm sm:grid-cols-3">
              <div className="flex items-center gap-2 text-slate-600">
                <Mail size={16} className="text-blue-600 shrink-0" />
                <span className="truncate">{form.email}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Phone size={16} className="text-blue-600 shrink-0" />
                <span className="truncate">{form.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <MapPin size={16} className="text-blue-600 shrink-0" />
                <span className="truncate">{form.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-sm w-fit">
          {TABS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeTab === key
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 hover:text-blue-600"
              }`}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="mt-6">
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-6">
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-400">
                    About
                  </h2>
                  {editing ? (
                    <textarea
                      value={form.bio}
                      onChange={handleChange("bio")}
                      rows={4}
                      className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                  ) : (
                    <p className="text-sm leading-relaxed text-slate-600">{form.bio}</p>
                  )}
                </section>

                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-400">
                    Professional Details
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field
                      icon={Briefcase}
                      label="Designation"
                      value={form.designation}
                      editing={editing}
                      onChange={handleChange("designation")}
                    />
                    <Field
                      icon={Building2}
                      label="Organization"
                      value={form.organization}
                      editing={editing}
                      onChange={handleChange("organization")}
                    />
                    <Field
                      icon={Mail}
                      label="Email"
                      value={form.email}
                      editing={editing}
                      onChange={handleChange("email")}
                    />
                    <Field
                      icon={Phone}
                      label="Phone"
                      value={form.phone}
                      editing={editing}
                      onChange={handleChange("phone")}
                    />
                    <Field
                      icon={MapPin}
                      label="Location"
                      value={form.location}
                      editing={editing}
                      onChange={handleChange("location")}
                    />
                  </div>
                </section>

                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-400">
                    Areas of Specialization
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {form.specializations.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </section>
              </div>

              {/* Side card */}
              <div className="space-y-6">
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-400">
                    Membership
                  </h2>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Tier</span>
                      <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700">
                        {form.membershipTier}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Member ID</span>
                      <span className="font-mono text-xs font-semibold text-slate-700">
                        {form.memberId}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Since</span>
                      <span className="font-semibold text-slate-700">{form.memberSince}</span>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          )}

          {activeTab === "membership" && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-blue-600">
                    Current Plan
                  </p>
                  <h2 className="mt-1 text-2xl font-bold text-slate-900">
                    {form.membershipTier}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Member since {form.memberSince} · ID {form.memberId}
                  </p>
                </div>
                <button className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700">
                  Manage Membership
                </button>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  { label: "Renewal Date", value: "March 12, 2027", icon: CalendarDays },
                  { label: "Chapter", value: "North India Chapter", icon: Building2 },
                  { label: "Status", value: "Active & Verified", icon: BadgeCheck },
                ].map(({ label, value, icon: Icon }) => (
                  <div
                    key={label}
                    className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                  >
                    <Icon size={18} className="mb-2 text-blue-600" />
                    <p className="text-xs font-semibold text-slate-400">{label}</p>
                    <p className="mt-0.5 text-sm font-bold text-slate-800">{value}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeTab === "security" && (
            <div className="space-y-6">
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <KeyRound size={18} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-800">Password</h3>
                    <p className="mt-0.5 text-sm text-slate-500">
                      Last changed 4 months ago.
                    </p>
                  </div>
                  <button className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">
                    Change
                  </button>
                </div>
              </section>

              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Shield size={18} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-800">Two-Factor Authentication</h3>
                    <p className="mt-0.5 text-sm text-slate-500">
                      Add an extra layer of security to your account.
                    </p>
                  </div>
                  <button className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
                    Enable
                  </button>
                </div>
              </section>

              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Bell size={18} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-800">Login Alerts</h3>
                    <p className="mt-0.5 text-sm text-slate-500">
                      Get notified when your account is accessed from a new device.
                    </p>
                  </div>
                  <button className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">
                    Manage
                  </button>
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Field = ({ icon: Icon, label, value, editing, onChange }) => (
  <div>
    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-400">
      <Icon size={13} />
      {label}
    </label>
    {editing ? (
      <input
        value={value}
        onChange={onChange}
        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
      />
    ) : (
      <p className="text-sm font-semibold text-slate-800">{value}</p>
    )}
  </div>
);

export default Profile;