// import React from "react";
// import { Link } from "react-router-dom";
// import {
//   Users,
//   GraduationCap,
//   Scale,
//   Briefcase,
//   Lightbulb,
//   BookOpen,
//   Landmark,
//   Award,
//   ArrowRight,
//   ShieldCheck,
//     ClipboardList, Settings, FileText, Wallet, Layers,
// } from "lucide-react";

// const programs = [
//   {
//     icon: <GraduationCap size={32} />,
//     title: "IP Training & Workshops",
//     description:
//       "Professional training and certification-oriented workshops for IP practitioners.",
//   },
//   {
//     icon: <BookOpen size={32} />,
//     title: "Patent Practice",
//     description:
//       "Patent drafting, filing, prosecution, and practical case study sessions.",
//   },
//   {
//     icon: <Scale size={32} />,
//     title: "Trademark & Copyright",
//     description:
//       "Programs covering trademarks, copyrights, industrial designs, and legal updates.",
//   },
//   {
//     icon: <Briefcase size={32} />,
//     title: "Commercialization",
//     description:
//       "Discussions on IP licensing, commercialization, technology transfer, and valuation.",
//   },
//   {
//     icon: <Lightbulb size={32} />,
//     title: "Startup & MSME Support",
//     description:
//       "Awareness initiatives helping startups and MSMEs protect and grow their innovations.",
//   },
//   {
//     icon: <Users size={32} />,
//     title: "Research & Conferences",
//     description:
//       "Academic events, expert talks, panel discussions, networking, and policy dialogue.",
//   },
// ];

// const JoinUs = () => {
//   return (
//     <section className="bg-slate-50 py-20">
//       <div className="max-w-7xl mx-auto px-6">

//         {/* Heading */}
//         <div className="text-center max-w-3xl mx-auto mb-16">
//           <span className="text-blue-700 font-semibold uppercase tracking-wider">
            
//           </span>

//           <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3">
//             Why Join Us?
//           </h2>

//           <p className="text-gray-600 mt-6 leading-8">
//             By becoming a member of the International IP Practitioners
//             Association, you become part of a professional community dedicated
//             to strengthening the Intellectual Property ecosystem through
//             learning, networking, collaboration, professional visibility, and
//             innovation.
//           </p>
//         </div>

//         {/* Benefits */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">

//           <div className="bg-white rounded-2xl p-8 shadow hover:shadow-xl transition">
//             <Award className="text-blue-700 mb-5" size={40} />
//             <h3 className="text-xl font-semibold mb-3">
//               Professional Growth
//             </h3>
//             <p className="text-gray-600">
//               Enhance your skills through training programs, certifications,
//               workshops, and expert-led sessions.
//             </p>
//           </div>

//           <div className="bg-white rounded-2xl p-8 shadow hover:shadow-xl transition">
//             <Users className="text-blue-700 mb-5" size={40} />
//             <h3 className="text-xl font-semibold mb-3">
//               Networking
//             </h3>
//             <p className="text-gray-600">
//               Connect with IP professionals, researchers, startups,
//               academicians, law firms, and industry leaders.
//             </p>
//           </div>

//           <div className="bg-white rounded-2xl p-8 shadow hover:shadow-xl transition">
//             <Lightbulb className="text-blue-700 mb-5" size={40} />
//             <h3 className="text-xl font-semibold mb-3">
//               Innovation
//             </h3>
//             <p className="text-gray-600">
//               Participate in initiatives promoting innovation, IP awareness,
//               commercialization, and entrepreneurship.
//             </p>
//           </div>

//           <div className="bg-white rounded-2xl p-8 shadow hover:shadow-xl transition">
//             <ShieldCheck className="text-blue-700 mb-5" size={40} />
//             <h3 className="text-xl font-semibold mb-3">
//               Professional Recognition
//             </h3>
//             <p className="text-gray-600">
//               Increase your professional visibility while contributing to a
//               strong and ethical IP ecosystem.
//             </p>
//           </div>

//         </div>

//         {/* Programs */}
//         <div className="mb-20">

//           <div className="text-center mb-12">
//             <h2 className="text-3xl font-bold text-slate-900">
//               Programs & Activities
//             </h2>

//             <p className="text-gray-600 mt-4">
//               Participate in practical learning experiences, networking events,
//               and policy discussions.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

//             {programs.map((item, index) => (
//               <div
//                 key={index}
//                 className="bg-white rounded-2xl p-8 shadow hover:-translate-y-2 hover:shadow-xl transition duration-300"
//               >
//                 <div className="text-blue-700 mb-5">
//                   {item.icon}
//                 </div>

//                 <h3 className="text-xl font-semibold mb-3">
//                   {item.title}
//                 </h3>

//                 <p className="text-gray-600 leading-7">
//                   {item.description}
//                 </p>
//               </div>
//             ))}

//           </div>
//         </div>

//         {/* Governance */}

//         {/* <div className="bg-white rounded-3xl shadow-lg p-10 lg:p-14 mb-20">

//           <div className="flex items-center gap-4 mb-6">
//             <Landmark className="text-blue-700" size={42} />
//             <h2 className="text-3xl font-bold text-slate-900">
//               Governance
//             </h2>
//           </div>

//           <p className="text-gray-600 leading-8 text-lg">
//             The Society is governed through a structured Governing Body
//             responsible for administration, management, policy decisions,
//             membership, finance, programs, and the overall development of the
//             Society. Transparent governance ensures that all resources are used
//             solely for promoting the aims and objectives of the Association.
//           </p>

//         </div> */}
//   {/* Governance */}
// <section className="bg-slate-50 py-20  px-4">
//   <div className="max-w-5xl mx-auto">
//     <div className="bg-white rounded-3xl shadow-xl ring-1 ring-slate-900/5 p-10 lg:p-14">

//       {/* Header */}
//       <div className="flex items-center gap-4 mb-6">
//         <div className="bg-blue-50 p-3 rounded-2xl">
//           <Landmark className="text-blue-700" size={36} />
//         </div>
//         <h2 className="text-3xl font-bold text-slate-900">
//           Governance
//         </h2>
//       </div>

//       {/* Intro */}
//       <p className="text-gray-600 leading-8 text-lg mb-10">
//         The Society is governed through a structured Governing Body
//         responsible for the following key areas of administration and
//         development:
//       </p>

//       {/* Pillars grid */}
//       <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mb-10">
//         {[
//           { icon: ClipboardList, label: "Administration" },
//           { icon: Settings, label: "Management" },
//           { icon: FileText, label: "Policy Decisions" },
//           { icon: Users, label: "Membership" },
//           { icon: Wallet, label: "Finance" },
//           { icon: Layers, label: "Programs" },
//         ].map(({ icon: Icon, label }) => (
//           <div
//             key={label}
//             className="flex flex-col items-center gap-3 text-center p-5 rounded-2xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/50 transition-colors"
//           >
//             <Icon className="text-blue-700" size={26} />
//             <span className="text-sm font-semibold text-slate-700">
//               {label}
//             </span>
//           </div>
//         ))}
//       </div>

//       {/* Transparency callout */}
//       <div className="flex items-start gap-4 bg-blue-50 border border-blue-100 rounded-2xl p-6">
//         <ShieldCheck className="text-blue-700 flex-shrink-0 mt-1" size={26} />
//         <p className="text-slate-700 leading-7">
//           Transparent governance ensures that all resources are used solely
//           for promoting the aims and objectives of the Association.
//         </p>
//       </div>

//     </div>
//   </div>
// </section>




//         {/* CTA */}

//         <div className=" bg-[#0f3d78] p-12   rounded-xl text-white text-center">

//           <h2 className="text-4xl font-bold mb-6">
//             Join the Movement
//           </h2>

//           <p className="max-w-3xl mx-auto text-blue-100 leading-8 mb-10">
//             Intellectual Property is at the heart of innovation, creativity,
//             research, and business growth. We invite IP professionals,
//             innovators, entrepreneurs, researchers, academicians, startups,
//             and industry leaders to build a stronger, collaborative, and
//             ethical Intellectual Property ecosystem together.
//           </p>
      
      
//        <Link 
//         to="/member"
//           className="bg-white text-black px-8 py-4 rounded-full font-semibold inline-flex items-center gap-2 hover:bg-gray-100 transition">
//             Become a Member
//             <ArrowRight size={20} />
//           </Link>

//         </div>

//       </div>
//     </section>
//   );
// };

// export default JoinUs;




import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  GraduationCap,
  Scale,
  Briefcase,
  Lightbulb,
  BookOpen,
  Landmark,
  Award,
  ArrowRight,
  ShieldCheck,
  ClipboardList,
  Settings,
  FileText,
  Wallet,
  Layers,
  Plus,
  Minus,
} from "lucide-react";

const programs = [
  {
    icon: <GraduationCap size={32} />,
    title: "IP Training & Workshops",
    description:
      "Professional training and certification-oriented workshops for IP practitioners.",
    details:
      "Hands-on sessions covering drafting exercises, mock prosecution, and certification tracks led by practicing experts.",
  },
  {
    icon: <BookOpen size={32} />,
    title: "Patent Practice",
    description:
      "Patent drafting, filing, prosecution, and practical case study sessions.",
    details:
      "Deep-dive workshops on claim drafting, office action responses, and cross-jurisdiction filing strategy.",
  },
  {
    icon: <Scale size={32} />,
    title: "Trademark & Copyright",
    description:
      "Programs covering trademarks, copyrights, industrial designs, and legal updates.",
    details:
      "Stay current with evolving case law, registration practice, and enforcement strategy across IP categories.",
  },
  {
    icon: <Briefcase size={32} />,
    title: "Commercialization",
    description:
      "Discussions on IP licensing, commercialization, technology transfer, and valuation.",
    details:
      "Frameworks for licensing negotiations, royalty structuring, and technology transfer agreements.",
  },
  {
    icon: <Lightbulb size={32} />,
    title: "Startup & MSME Support",
    description:
      "Awareness initiatives helping startups and MSMEs protect and grow their innovations.",
    details:
      "Guided IP audits, filing subsidies awareness, and portfolio-building support for early-stage ventures.",
  },
  {
    icon: <Users size={32} />,
    title: "Research & Conferences",
    description:
      "Academic events, expert talks, panel discussions, networking, and policy dialogue.",
    details:
      "Annual conferences, research symposiums, and policy roundtables connecting academia with industry.",
  },
];

const benefits = [
  {
    icon: Award,
    title: "Professional Growth",
    description:
      "Enhance your skills through training programs, certifications, workshops, and expert-led sessions.",
  },
  {
    icon: Users,
    title: "Networking",
    description:
      "Connect with IP professionals, researchers, startups, academicians, law firms, and industry leaders.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Participate in initiatives promoting innovation, IP awareness, commercialization, and entrepreneurship.",
  },
  {
    icon: ShieldCheck,
    title: "Professional Recognition",
    description:
      "Increase your professional visibility while contributing to a strong and ethical IP ecosystem.",
  },
];

const pillars = [
  { icon: ClipboardList, label: "Administration" },
  { icon: Settings, label: "Management" },
  { icon: FileText, label: "Policy Decisions" },
  { icon: Users, label: "Membership" },
  { icon: Wallet, label: "Finance" },
  { icon: Layers, label: "Programs" },
];

const JoinUs = () => {
  const [expandedProgram, setExpandedProgram] = useState(null);
  const [activePillar, setActivePillar] = useState(null);

  return (
    <section className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3">
            Why Join Us?
          </h2>

          <p className="text-gray-600 mt-6 leading-8">
            By becoming a member of the International IP Practitioners
            Association, you become part of a professional community dedicated
            to strengthening the Intellectual Property ecosystem through
            learning, networking, collaboration, professional visibility, and
            innovation.
          </p>
        </div>

        {/* Benefits */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {benefits.map(({ icon: Icon, title, description }, index) => (
            <div
              key={title}
              className="group bg-white rounded-2xl p-8 shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-default opacity-0 animate-[fadeInUp_0.5s_ease-out_forwards]"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative w-14 h-14 mb-5 flex items-center justify-center rounded-xl bg-blue-50 group-hover:bg-[#0f3d78] transition-colors duration-300">
                <Icon
                  className="text-blue-700 group-hover:text-white transition-colors duration-300 group-hover:scale-110 group-hover:rotate-6"
                  size={26}
                />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-slate-900">
                {title}
              </h3>
              <p className="text-gray-600">{description}</p>
              <div className="w-0 group-hover:w-full h-0.5 bg-blue-600 mt-5 transition-all duration-500"></div>
            </div>
          ))}
        </div>

        {/* Programs */}
        <div className="mb-20">
          <div className="text-center mb-12 opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]">
            <h2 className="text-3xl font-bold text-slate-900">
              Programs & Activities
            </h2>
            <p className="text-gray-600 mt-4">
              Participate in practical learning experiences, networking events,
              and policy discussions. Tap a card to see more.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
            {programs.map((item, index) => {
              const isOpen = expandedProgram === index;
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() =>
                    setExpandedProgram((prev) => (prev === index ? null : index))
                  }
                  className={`text-left w-full bg-white rounded-2xl p-8 shadow transition-all duration-300 opacity-0 animate-[fadeInUp_0.5s_ease-out_forwards] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40 ${
                    isOpen
                      ? "shadow-xl ring-2 ring-blue-600/30 -translate-y-1"
                      : "hover:-translate-y-2 hover:shadow-xl"
                  }`}
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className={`text-blue-700 mb-5 transition-transform duration-300 ${
                        isOpen ? "scale-110" : ""
                      }`}
                    >
                      {item.icon}
                    </div>
                    <span
                      className={`flex-shrink-0 rounded-full p-1.5 border transition-all duration-300 ${
                        isOpen
                          ? "bg-[#0f3d78] border-[#0f3d78] text-white rotate-180"
                          : "border-slate-200 text-slate-400"
                      }`}
                    >
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold mb-3 text-slate-900">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 leading-7">{item.description}</p>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 mt-4"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pt-4 border-t border-slate-100 text-sm text-slate-500 leading-6">
                        {item.details}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Governance */}
        <section className="bg-slate-50 mb-20">
          <div className="max-w-5xl mx-auto">
            <div className="bg-white rounded-3xl shadow-xl ring-1 ring-slate-900/5 p-10 lg:p-14">
              {/* Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-blue-50 p-3 rounded-2xl">
                  <Landmark className="text-blue-700" size={36} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">
                  Governance
                </h2>
              </div>

              {/* Intro */}
              <p className="text-gray-600 leading-8 text-lg mb-10">
                The Society is governed through a structured Governing Body
                responsible for the following key areas of administration and
                development:
              </p>

              {/* Pillars grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mb-10">
                {pillars.map(({ icon: Icon, label }, index) => {
                  const isActive = activePillar === index;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() =>
                        setActivePillar((prev) => (prev === index ? null : index))
                      }
                      className={`flex flex-col items-center gap-3 text-center p-5 rounded-2xl border transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40 ${
                        isActive
                          ? "border-blue-600 bg-[#0f3d78] shadow-md scale-[1.03]"
                          : "border-slate-100 hover:border-blue-200 hover:bg-blue-50/50 hover:scale-[1.02]"
                      }`}
                    >
                      <Icon
                        className={`transition-colors duration-300 ${
                          isActive ? "text-white" : "text-blue-700"
                        }`}
                        size={26}
                      />
                      <span
                        className={`text-sm font-semibold transition-colors duration-300 ${
                          isActive ? "text-white" : "text-slate-700"
                        }`}
                      >
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Transparency callout */}
              <div className="flex items-start gap-4 bg-blue-50 border border-blue-100 rounded-2xl p-6">
                <ShieldCheck
                  className="text-blue-700 flex-shrink-0 mt-1"
                  size={26}
                />
                <p className="text-slate-700 leading-7">
                  Transparent governance ensures that all resources are used
                  solely for promoting the aims and objectives of the
                  Association.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="relative overflow-hidden bg-[#0f3d78] p-12 rounded-xl text-white text-center">
          {/* Animated floating shapes */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/5 rounded-full animate-[float_8s_ease-in-out_infinite]"></div>
          <div className="absolute -bottom-16 -right-10 w-56 h-56 bg-white/5 rounded-full animate-[float_10s_ease-in-out_infinite_reverse]"></div>

          <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-6">Join the Movement</h2>

            <p className="max-w-3xl mx-auto text-blue-100 leading-8 mb-10">
              Intellectual Property is at the heart of innovation, creativity,
              research, and business growth. We invite IP professionals,
              innovators, entrepreneurs, researchers, academicians, startups,
              and industry leaders to build a stronger, collaborative, and
              ethical Intellectual Property ecosystem together.
            </p>

            <Link
              to="/member"
              className="group bg-white text-black px-8 py-4 rounded-full font-semibold inline-flex items-center gap-2 hover:bg-gray-100 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
            >
              Become a Member
              <ArrowRight
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-15px) translateX(10px); }
        }
      `}</style>
    </section>
  );
};

export default JoinUs;