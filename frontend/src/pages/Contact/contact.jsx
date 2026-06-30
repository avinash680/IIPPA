import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Users,
  MessageCircle,
} from "lucide-react";

const Contact = () => {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative h-[400px] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=1600')",
        }}
      >
        <div className="absolute inset-0 bg-blue-950/75"></div>

        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Contact Us
          </h1>

          <p className="max-w-2xl mx-auto text-lg text-gray-200">
            We'd love to hear from you. Reach out for membership,
            collaboration, programs, or general enquiries.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14">

          {/* Contact Form */}
          <div className="bg-slate-50 rounded-3xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">
              Send Us a Message
            </h2>

            <form className="space-y-6">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full border border-gray-300 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border border-gray-300 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border border-gray-300 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full border border-gray-300 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold flex items-center gap-2"
              >
                <Send size={18} />
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Details */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-8">
              Contact Information
            </h2>

            <div className="space-y-6">

              <div className="flex items-start gap-4 bg-slate-50 p-6 rounded-2xl">
                <Mail className="text-blue-600 mt-1" size={28} />

                <div>
                  <h3 className="font-semibold text-lg">Email</h3>
                  <p className="text-gray-600">
                    info@iippa.org
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-slate-50 p-6 rounded-2xl">
                <Phone className="text-green-600 mt-1" size={28} />

                <div>
                  <h3 className="font-semibold text-lg">Phone</h3>
                  <p className="text-gray-600">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-slate-50 p-6 rounded-2xl">
                <MapPin className="text-red-600 mt-1" size={28} />

                <div>
                  <h3 className="font-semibold text-lg">Office</h3>
                  <p className="text-gray-600">
                    Chandigarh, India
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Join the Movement */}
      <section className="py-20 bg-blue-700">
        <div className="max-w-5xl mx-auto px-6 text-center text-white">

          <div className="flex justify-center mb-6">
            <div className="bg-white/20 p-5 rounded-full">
              <Users size={45} />
            </div>
          </div>

          <h2 className="text-4xl font-bold mb-6">
            Join the Movement
          </h2>

          <p className="text-lg text-blue-100 leading-8 mb-10">
            Intellectual property is central to innovation, creativity,
            research, and business growth. The International IP
            Practitioners Association invites IP professionals,
            researchers, innovators, entrepreneurs, academicians,
            and industry stakeholders to join hands in building a
            stronger and more ethical Intellectual Property ecosystem.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-10">

            <div className="bg-white text-slate-900 rounded-2xl p-6">
              <Mail className="mx-auto text-blue-600 mb-4" size={32} />
              <h3 className="font-semibold text-lg mb-2">Email</h3>
              <p>info@iippa.org</p>
            </div>

            <div className="bg-white text-slate-900 rounded-2xl p-6">
              <Phone className="mx-auto text-green-600 mb-4" size={32} />
              <h3 className="font-semibold text-lg mb-2">Phone</h3>
              <p>+91 98765 43210</p>
            </div>

            <div className="bg-white text-slate-900 rounded-2xl p-6">
              <MapPin className="mx-auto text-red-600 mb-4" size={32} />
              <h3 className="font-semibold text-lg mb-2">Office</h3>
              <p>Chandigarh, India</p>
            </div>

          </div>

          <button className="bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition flex items-center gap-2 mx-auto">
            <MessageCircle size={20} />
            Get in Touch
          </button>

        </div>
      </section>
    </>
  );
};

export default Contact;