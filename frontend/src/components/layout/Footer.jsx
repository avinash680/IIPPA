import React from "react";

import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaXTwitter,
} from "react-icons/fa6";



const Footer = () => {
  return (
    <footer className="bg-slate-950 text-gray-300">
      {/* Top Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-10">

          {/* About */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-5">
              IIPPA
            </h2>

            <p className="leading-7 text-gray-400">
              International IP Practitioners Association is committed to
              promoting innovation, professional excellence, collaboration,
              education, and awareness in Intellectual Property rights.
            </p>

<div className="flex gap-4 mt-6">
  <a
    href="#"
    className="bg-slate-800 p-3 rounded-full hover:bg-blue-600 transition"
  >
    <FaFacebookF size={18} />
  </a>

  <a
    href="#"
    className="bg-slate-800 p-3 rounded-full hover:bg-blue-600 transition"
  >
    <FaLinkedinIn size={18} />
  </a>

  <a
    href="#"
    className="bg-slate-800 p-3 rounded-full hover:bg-blue-600 transition"
  >
    <FaXTwitter size={18} />
  </a>

  <a
    href="#"
    className="bg-slate-800 p-3 rounded-full hover:bg-blue-600 transition"
  >
    <FaInstagram size={18} />
  </a>
</div>
</div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {[
                "Home",
                "About Us",
                "Membership",
                "Events",
                "Gallery",
                "Contact",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="flex items-center gap-2 hover:text-blue-400 transition"
                  >
                    <ArrowRight size={16} />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-5">
              Programs
            </h3>

            <ul className="space-y-3">
              {[
                "IP Training",
                "Patent Drafting",
                "Trademark Law",
                "Copyright",
                "Licensing",
                "Workshops",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="flex items-center gap-2 hover:text-blue-400 transition"
                  >
                    <ArrowRight size={16} />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-5">
              Contact Us
            </h3>

            <div className="space-y-5">

              <div className="flex gap-3">
                <MapPin className="text-blue-500 mt-1" size={20} />
                <p>
                  New Delhi, India
                </p>
              </div>

              <div className="flex gap-3">
                <Mail className="text-blue-500 mt-1" size={20} />
                <p>info@iippa.org</p>
              </div>

              <div className="flex gap-3">
                <Phone className="text-blue-500 mt-1" size={20} />
                <p>+91 98765 43210</p>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Newsletter */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-10">

          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">

            <div>
              <h3 className="text-2xl font-bold text-white">
                Stay Updated
              </h3>
              <p className="text-gray-400 mt-2">
                Subscribe to receive updates on events, workshops, and IP news.
              </p>
            </div>

            <div className="flex w-full lg:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-5 py-3 rounded-l-lg w-full lg:w-80 text-black outline-none"
              />

              <button className="bg-blue-600 hover:bg-blue-700 px-6 rounded-r-lg font-semibold">
                Subscribe
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} International IP Practitioners
            Association. All Rights Reserved.
          </p>

          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-blue-400">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-blue-400">
              Terms & Conditions
            </a>

            <a href="#" className="hover:text-blue-400">
              Sitemap
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;