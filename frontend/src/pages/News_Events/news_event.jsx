import React from "react";
import {
  CalendarDays,
  Clock,
  MapPin,
  ArrowRight,
  Newspaper,
  Users,
  Bell,
} from "lucide-react";

const events = [
  {
    title: "International IP Summit 2026",
    date: "15 August 2026",
    time: "10:00 AM",
    location: "New Delhi, India",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=900",
    description:
      "A flagship conference bringing together innovators, patent professionals, researchers, startups and industry leaders.",
  },
  {
    title: "AI & Intellectual Property Webinar",
    date: "30 September 2026",
    time: "04:00 PM",
    location: "Online",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900",
    description:
      "Learn how Artificial Intelligence is transforming patents, copyrights and global innovation.",
  },
  {
    title: "Innovation Bootcamp",
    date: "20 October 2026",
    time: "09:30 AM",
    location: "Bengaluru",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900",
    description:
      "Hands-on sessions for startups, students and researchers on IP strategy and commercialization.",
  },
];

const news = [
  {
    title: "IIPPA Launches Global Innovation Network",
    date: "June 2026",
    category: "Announcement",
  },
  {
    title: "Patent Awareness Program Successfully Conducted",
    date: "May 2026",
    category: "Workshop",
  },
  {
    title: "Women Innovators Initiative Opens Applications",
    date: "April 2026",
    category: "Program",
  },
  {
    title: "Technology Transfer Forum Connects Universities",
    date: "March 2026",
    category: "Conference",
  },
];

export default function newsevents() {
  return (
    <div className="bg-gray-50">

      {/* Hero */}

      <section className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <span className="px-5 py-2 rounded-full bg-white/10 border border-white/20">
            IIPPA News & Events
          </span>

          <h1 className="text-5xl md:text-6xl font-bold mt-8">
            News & Events
          </h1>

          <p className="text-blue-100 mt-6 max-w-3xl mx-auto text-lg">
            Stay updated with the latest conferences, webinars, innovation
            programs, workshops and announcements from the International IP
            Practitioners Association.
          </p>

        </div>
      </section>

      {/* Featured Event */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="rounded-3xl overflow-hidden bg-white shadow-xl grid lg:grid-cols-2">

          <img
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200"
            alt=""
            className="h-full object-cover"
          />

          <div className="p-10 flex flex-col justify-center">

            <span className="text-blue-600 font-semibold uppercase">
              Featured Event
            </span>

            <h2 className="text-4xl font-bold mt-3">
              Global Intellectual Property Summit
            </h2>

            <p className="text-gray-600 mt-6">
              Join leading IP professionals, innovators, startups, researchers,
              universities and policymakers for knowledge sharing, networking
              and collaboration.
            </p>

            <button className="mt-8 w-fit bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition">
              Register Now
            </button>

          </div>

        </div>

      </section>

      {/* Upcoming Events */}

      <section className="max-w-7xl mx-auto px-6 pb-20">

        <h2 className="text-4xl font-bold text-center mb-14">
          Upcoming Events
        </h2>

        <div className="grid lg:grid-cols-3 gap-8">

          {events.map((event, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition"
            >
              <img
                src={event.image}
                alt={event.title}
                className="h-56 w-full object-cover"
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold mb-4">
                  {event.title}
                </h3>

                <div className="space-y-2 text-gray-600 text-sm">

                  <p className="flex items-center gap-2">
                    <CalendarDays size={18} />
                    {event.date}
                  </p>

                  <p className="flex items-center gap-2">
                    <Clock size={18} />
                    {event.time}
                  </p>

                  <p className="flex items-center gap-2">
                    <MapPin size={18} />
                    {event.location}
                  </p>

                </div>

                <p className="mt-5 text-gray-600">
                  {event.description}
                </p>

                <button className="mt-6 text-blue-600 font-semibold flex items-center gap-2">
                  View Details <ArrowRight size={18} />
                </button>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* Latest News */}

      <section className="bg-white py-20">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-14">
            Latest News
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            {news.map((item, index) => (
              <div
                key={index}
                className="border rounded-2xl p-8 hover:border-blue-600 hover:shadow-lg transition"
              >
                <div className="flex items-center gap-3 mb-5">

                  <div className="bg-blue-100 p-3 rounded-full">
                    <Newspaper className="text-blue-600" />
                  </div>

                  <span className="text-sm bg-blue-600 text-white px-3 py-1 rounded-full">
                    {item.category}
                  </span>

                </div>

                <h3 className="text-2xl font-semibold">
                  {item.title}
                </h3>

                <p className="text-gray-500 mt-3">
                  {item.date}
                </p>

                <button className="mt-5 text-blue-600 font-semibold flex items-center gap-2">
                  Read More <ArrowRight size={18} />
                </button>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Timeline */}

      <section className="py-20 bg-gray-100">

        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-14">
            2026 Event Timeline
          </h2>

          <div className="space-y-8">

            {[
              "January - Patent Awareness Workshop",
              "March - Technology Transfer Forum",
              "June - Innovation Challenge",
              "August - Global IP Summit",
              "October - Startup Bootcamp",
              "December - Innovation Awards",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow flex items-center gap-4"
              >
                <Bell className="text-blue-600" />
                <span className="font-medium">{item}</span>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Newsletter */}

      <section className="bg-gradient-to-r bg-[#0f3d78] text-white py-20">

        <div className="max-w-4xl mx-auto text-center px-6">

          <Users size={60} className="mx-auto mb-6" />

          <h2 className="text-4xl font-bold">
            Never Miss an Update
          </h2>

          <p className="mt-5 text-blue-100">
            Subscribe to receive the latest news, events, webinars,
            conferences, workshops and innovation opportunities from IIPPA.
          </p>

          <div className="flex flex-col md:flex-row gap-4 mt-10 justify-center">

            <input
              type="email"
              placeholder="Enter your email"
              className="px-5 py-4 border- text-white w-full md:w-96 outline-none"
            />

            <button className="bg-white text-red-700 px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
              Subscribe
            </button>

          </div>

        </div>

      </section>

    </div>
  );
}