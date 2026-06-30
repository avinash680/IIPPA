import React from "react";
import {
  BookOpen,
  GraduationCap,
  FileText,
  Scale,
  Globe,
  Download,
  Search,
  ArrowRight,
} from "lucide-react";

const resources = [
  {
    title: "Knowledge Centre",
    icon: <BookOpen size={42} />,
    color: "from-blue-500 to-cyan-500",
    description:
      "Explore articles, FAQs, expert guides, educational resources, and practical insights on Intellectual Property.",
    items: [
      "IP Articles",
      "Beginner Guides",
      "FAQs",
      "Innovation Resources",
      "Educational Content",
    ],
  },
  {
    title: "Learning & Training",
    icon: <GraduationCap size={42} />,
    color: "from-purple-500 to-pink-500",
    description:
      "Enhance your knowledge through webinars, certification programs, workshops, e-learning, and recorded sessions.",
    items: [
      "Webinars",
      "Certification Programs",
      "Online Courses",
      "Workshops",
      "Recorded Sessions",
    ],
  },
  {
    title: "Templates & Toolkits",
    icon: <FileText size={42} />,
    color: "from-orange-500 to-red-500",
    description:
      "Access practical templates, agreements, filing guides, checklists, and ready-to-use toolkits.",
    items: [
      "Patent Templates",
      "Trademark Forms",
      "Checklists",
      "Legal Agreements",
      "Filing Guides",
    ],
  },
  {
    title: "Publications & Research",
    icon: <Download size={42} />,
    color: "from-green-500 to-emerald-500",
    description:
      "Browse white papers, journals, case studies, newsletters, policy briefs, and industry research reports.",
    items: [
      "Research Papers",
      "White Papers",
      "Case Studies",
      "Newsletters",
      "Industry Reports",
    ],
  },
  {
    title: "IP Laws & Global Resources",
    icon: <Scale size={42} />,
    color: "from-indigo-500 to-blue-600",
    description:
      "Find national and international IP laws, WIPO resources, patent databases, government schemes, and useful links.",
    items: [
      "Patent Database",
      "WIPO Resources",
      "Government Schemes",
      "Global IP Laws",
      "Useful Links",
    ],
  },
];

const downloads = [
  "Patent Filing Checklist",
  "Trademark Registration Guide",
  "IP Strategy Toolkit",
  "Startup IP Handbook",
  "Research Commercialization Guide",
  "Technology Transfer Toolkit",
];

export default function resource() {
  return (
    <div className="bg-slate-50">

      {/* Hero */}

      <section className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <span className="bg-white/10 border border-white/20 rounded-full px-5 py-2">
            IIPPA Resource Centre
          </span>

          <h1 className="text-5xl md:text-6xl font-bold mt-8">
            Resources
          </h1>

          <p className="mt-6 max-w-3xl mx-auto text-slate-300 text-lg">
            Discover comprehensive Intellectual Property knowledge, learning
            materials, publications, templates, legal resources, and global
            innovation tools to support your professional journey.
          </p>

          {/* Search */}

          <div className="mt-10 max-w-xl mx-auto relative">

            <Search
              className="absolute left-5 top-4 text-gray-400"
              size={20}
            />

            <input
              type="text"
              placeholder="Search Resources..."
              className="w-full rounded-full py-4 pl-14 pr-5 text-gray-700 outline-none"
            />

          </div>

        </div>
      </section>

      {/* Categories */}

      <section className="py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">

            <h2 className="text-4xl font-bold">
              Explore Resources
            </h2>

            <p className="text-gray-600 mt-4">
              Everything you need to learn, protect and commercialize innovation.
            </p>

          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

            {resources.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:-translate-y-2 hover:shadow-2xl transition duration-500"
              >
                <div
                  className={`bg-gradient-to-r ${item.color} p-8 text-white`}
                >
                  {item.icon}

                  <h3 className="text-2xl font-bold mt-5">
                    {item.title}
                  </h3>
                </div>

                <div className="p-7">

                  <p className="text-gray-600 mb-6">
                    {item.description}
                  </p>

                  <ul className="space-y-3">

                    {item.items.map((list, i) => (
                      <li
                        key={i}
                        className="flex items-center text-gray-700"
                      >
                        <ArrowRight
                          className="text-blue-600 mr-2"
                          size={16}
                        />

                        {list}
                      </li>
                    ))}

                  </ul>

                  <button className="mt-8 text-blue-600 font-semibold hover:text-blue-800">
                    Learn More →
                  </button>

                </div>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Featured Downloads */}

      <section className="bg-white py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">

            <h2 className="text-4xl font-bold">
              Featured Downloads
            </h2>

            <p className="text-gray-600 mt-3">
              Popular templates, guides and practical toolkits.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {downloads.map((file, index) => (
              <div
                key={index}
                className="bg-slate-50 rounded-2xl border p-6 flex justify-between items-center hover:shadow-lg transition"
              >
                <div>

                  <h3 className="font-semibold">
                    {file}
                  </h3>

                  <p className="text-gray-500 text-sm">
                    PDF Download
                  </p>

                </div>

                <button className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700">

                  <Download size={18} />

                </button>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Statistics */}

      <section className="py-20 bg-slate-100">

        <div className="max-w-6xl mx-auto px-6">

          <div className="grid md:grid-cols-4 gap-8 text-center">

            {[
              ["500+", "Knowledge Articles"],
              ["100+", "Training Sessions"],
              ["50+", "Templates"],
              ["30+", "Research Publications"],
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow"
              >
                <h3 className="text-5xl font-bold text-blue-600">
                  {stat[0]}
                </h3>

                <p className="mt-3 text-gray-600">
                  {stat[1]}
                </p>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="py-20 bg-gradient-to-r bg-[#0f3d78] text-white">

        <div className="max-w-5xl mx-auto text-center px-6">

          <Globe
            size={60}
            className="mx-auto mb-6"
          />

          <h2 className="text-4xl font-bold">
            Expand Your IP Knowledge
          </h2>

          <p className="mt-5 text-lg text-blue-100">
            Access expert resources, educational content, research
            publications, and practical tools to strengthen your Intellectual
            Property journey.
          </p>

          <button className="mt-10 bg-white text-blue-700 px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
            Browse All Resources
          </button>

        </div>

      </section>

    </div>
  );
}