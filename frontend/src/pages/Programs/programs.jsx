import React from "react";
import {
  Lightbulb,
  Rocket,
  Building2,
  GraduationCap,
  Users,
  Globe,
  Briefcase,
  Cpu,
  Award,
  BookOpen,
  FlaskConical,
  ShieldCheck,
  Handshake,
  ArrowRight,
} from "lucide-react";

const programs = [
  {
    icon: <Lightbulb size={34} />,
    title: "IIPPA Innovators Program",
    audience: "Innovators • Students • Faculty • Researchers • Startups",
    color: "from-blue-500 to-cyan-500",
    activities: [
      "Monthly IP Clinics",
      "Patentability Assessment",
      "Innovation Bootcamps",
      "Idea to Patent Workshops",
      "Prototype Guidance",
      "IP Mentorship",
    ],
  },
  {
    icon: <Rocket size={34} />,
    title: "IIPPA Startups",
    audience: "Startups • Incubators • Entrepreneurs",
    color: "from-purple-500 to-pink-500",
    activities: [
      "Startup IP Audits",
      "Patent Strategy",
      "Trademark Clinics",
      "Investment Readiness",
      "Licensing Workshops",
      "Investor Connect",
    ],
  },
  {
    icon: <Building2 size={34} />,
    title: "IIPPA MSME Connect",
    audience: "MSMEs • Manufacturing • Small Business",
    color: "from-orange-500 to-red-500",
    activities: [
      "Brand Protection",
      "Design Registration",
      "Trade Secrets",
      "Technology Upgradation",
      "Export IP Strategy",
      "Patent Search",
    ],
  },
  {
    icon: <Users size={34} />,
    title: "Women Innovators",
    audience: "Women Entrepreneurs & Researchers",
    color: "from-pink-500 to-rose-500",
    activities: [
      "Innovation Awards",
      "Leadership Programs",
      "Patent Assistance",
      "Funding Connect",
      "Mentorship",
      "Investor Access",
    ],
  },
  {
    icon: <GraduationCap size={34} />,
    title: "Young Innovators",
    audience: "School & College Students",
    color: "from-green-500 to-emerald-500",
    activities: [
      "Hackathons",
      "Innovation Challenges",
      "Patent Awareness",
      "Innovation Olympiad",
      "Summer Camps",
      "Mentorship",
    ],
  },
  {
    icon: <FlaskConical size={34} />,
    title: "Faculty & Researchers",
    audience: "Faculty • Scientists • Researchers",
    color: "from-indigo-500 to-blue-500",
    activities: [
      "Patent Drafting",
      "Technology Transfer",
      "Research Funding",
      "Grant Writing",
      "Patent Analytics",
      "Industry Collaboration",
    ],
  },
  {
    icon: <BookOpen size={34} />,
    title: "University Chapter",
    audience: "Universities & Colleges",
    color: "from-teal-500 to-cyan-500",
    activities: [
      "Patent Clubs",
      "Monthly Talks",
      "Innovation Festivals",
      "Industry Visits",
      "Workshops",
      "Leadership",
    ],
  },
  {
    icon: <Globe size={34} />,
    title: "Global Patent Professionals",
    audience: "Patent Attorneys • Agents • Lawyers",
    color: "from-violet-500 to-indigo-500",
    activities: [
      "Annual Summit",
      "International Conferences",
      "Referral Network",
      "Expert Panels",
      "Case Studies",
      "CPD",
    ],
  },
  {
    icon: <Handshake size={34} />,
    title: "Technology Transfer Network",
    audience: "Universities • Industry • Investors",
    color: "from-yellow-500 to-orange-500",
    activities: [
      "Technology Marketplace",
      "Licensing Events",
      "Industry Matching",
      "Innovation Showcase",
      "Technology Valuation",
    ],
  },
  {
    icon: <Cpu size={34} />,
    title: "AI & Emerging Technologies",
    audience: "AI • Blockchain • Quantum • Biotech",
    color: "from-sky-500 to-blue-500",
    activities: [
      "Expert Sessions",
      "Patent Landscape",
      "Policy Discussions",
      "Emerging Tech Reports",
    ],
  },
  {
    icon: <Globe size={34} />,
    title: "Global Speaker Series",
    audience: "Experts • CEOs • WIPO • USPTO",
    color: "from-fuchsia-500 to-purple-500",
    activities: [
      "AI & IP",
      "Copyright",
      "Patents",
      "Licensing",
      "Technology Transfer",
    ],
  },
  {
    icon: <ShieldCheck size={34} />,
    title: "IP Clinics",
    audience: "Open for Everyone",
    color: "from-green-500 to-teal-500",
    activities: [
      "Patent Advice",
      "Trademark",
      "Copyright",
      "Design Registration",
      "Trade Secrets",
    ],
  },
  {
    icon: <Award size={34} />,
    title: "Innovation Awards",
    audience: "Startups • Faculty • Students",
    color: "from-amber-500 to-yellow-500",
    activities: [
      "Best Startup",
      "Best Patent",
      "Young Inventor",
      "Women Innovator",
      "MSME Innovation",
    ],
  },
];

const benefits = [
  "Patent Support",
  "Expert Mentorship",
  "Investor Connect",
  "International Networking",
  "Research Commercialization",
  "Technology Licensing",
  "Funding Opportunities",
  "Innovation Showcase",
];

const vision = [
  "IIPPA Innovate",
  "IIPPA Start",
  "IIPPA Women",
  "IIPPA Young",
  "IIPPA Research",
  "IIPPA MSME",
  "IIPPA Global",
  "IIPPA Transfer",
  "IIPPA AI",
  "IIPPA Policy",
  "IIPPA Learn",
  "IIPPA Connect",
];

export default function Programs() {
  return (
    <div className="bg-slate-50">

      {/* Hero */}

      <section className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="px-5 py-2 rounded-full bg-white/10 border border-white/20">
            International IP Practitioners Association
          </span>

          <h1 className="text-5xl md:text-6xl font-bold mt-8">
            IIPPA Programs
          </h1>

          <p className="text-xl text-slate-300 mt-6 max-w-3xl mx-auto">
            Connecting Innovation with Intellectual Property Worldwide through
            education, mentorship, research, commercialization and global
            collaboration.
          </p>
        </div>
      </section>

      {/* Programs */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold">
            Our Programs
          </h2>
          <p className="text-gray-600 mt-4">
            Empowering innovators, researchers, startups and professionals.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">

          {programs.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 overflow-hidden"
            >
              <div className={`bg-gradient-to-r ${item.color} p-6 text-white`}>
                {item.icon}

                <h3 className="text-2xl font-bold mt-4">
                  {item.title}
                </h3>

                <p className="text-sm opacity-90 mt-2">
                  {item.audience}
                </p>
              </div>

              <div className="p-6">

                <ul className="space-y-3">
                  {item.activities.map((a, i) => (
                    <li
                      key={i}
                      className="flex items-center text-gray-700"
                    >
                      <ArrowRight
                        size={18}
                        className="mr-2 text-blue-600"
                      />
                      {a}
                    </li>
                  ))}
                </ul>

              </div>
            </div>
          ))}

        </div>

      </section>

      {/* Benefits */}

      <section className="bg-white py-20">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-14">
            Membership Benefits
          </h2>

          <div className="grid md:grid-cols-4 gap-6">

            {benefits.map((item, i) => (
              <div
                key={i}
                className="bg-blue-50 rounded-2xl p-6 text-center shadow hover:bg-blue-600 hover:text-white transition"
              >
                <h4 className="font-semibold text-lg">
                  {item}
                </h4>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Why Join */}

      <section className="py-20 bg-slate-100">

        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Why Join IIPPA?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {[
              "Students",
              "Faculty & Researchers",
              "Startups",
              "MSMEs",
              "Patent Professionals",
              "Educational Institutions",
            ].map((item) => (
              <div
                key={item}
                className="bg-white rounded-2xl shadow-lg p-8"
              >
                <h3 className="font-bold text-xl mb-4">{item}</h3>

                <p className="text-gray-600">
                  Gain mentorship, global networking, innovation support,
                  commercialization guidance, funding opportunities and
                  international recognition.
                </p>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Vision */}

      <section className="py-20">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-14">
            Flagship Vision
          </h2>

          <div className="flex flex-wrap justify-center gap-4">

            {vision.map((item) => (
              <span
                key={item}
                className="px-6 py-3 bg-gradient-to-r bg-[#0f3d78] text-white rounded-full shadow-lg"
              >
                {item}
              </span>
            ))}

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="bg-gradient-to-r bg-[#0f3d78] text-white py-20">

        <div className="max-w-5xl mx-auto text-center px-6">

          <h2 className="text-4xl font-bold">
            Join the Global Innovation Movement
          </h2>

          <p className="mt-6 text-lg text-blue-100">
            Become a part of the International IP Practitioners Association and
            collaborate with innovators, researchers, startups, industries,
            universities, and global IP professionals.
          </p>

          <button className="mt-10 bg-white text-blue-700 px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
            Become a Member
          </button>

        </div>

      </section>

    </div>
  );
}


