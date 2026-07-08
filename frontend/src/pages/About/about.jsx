// import React from "react";
// import { Link } from "react-router-dom";
// import {
//   Target,
//   Eye,
//   Users,
//   BookOpen,
//   ShieldCheck,
//   Globe,
//   CheckCircle2,
// } from "lucide-react";

// const objectives = [
//   "To promote high standards of competence, ethics, and professionalism among IP practitioners.",
//   "To provide continuous education, training, and skill development in intellectual property law and practice.",
//   "To create a professional platform for collaboration, networking, and exchange of knowledge among members.",
//   "To promote best practices in patent drafting, filing, prosecution, IP portfolio management, and commercialization.",
//   "To represent and advocate for the professional interests of IP practitioners before relevant authorities and institutions.",
//   "To support innovation, research, startups, and entrepreneurship by spreading awareness about intellectual property protection.",
//   "To encourage transparent governance, responsible professional conduct, and fair grievance redressal mechanisms.",
//   "To organize seminars, workshops, conferences, training programs, and public awareness campaigns on intellectual property rights.",
//   "To ensure inclusivity, diversity, and equal opportunity for IP practitioners across regions and professional backgrounds.",
//   "To develop digital platforms and professional resources for the sustainable growth of the Society and its members.",
// ];

// const About = () => {
//   return (
//     <>
//       {/* Hero Section */}
//       <section
//         className="relative h-[420px] bg-cover bg-center flex items-center justify-center"
//         style={{
//           backgroundImage:
//             "url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1600')",
//         }}
//       >
//         <div className="absolute inset-0 bg-blue-950/75"></div>

//         <div className="relative z-10 text-center text-white px-6">
//           <h1 className="text-5xl md:text-6xl font-bold mb-4">
//             About Us
//           </h1>

//           <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-200">
//             Building a strong, ethical, and globally connected community of
//             Intellectual Property professionals.
//           </p>
//         </div>
//       </section>

//       {/* About Society */}
//       <section className="py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
//           <div>
//             <span className="text-blue-600 font-semibold uppercase tracking-wider">
//               About the Society
//             </span>

//             <h2 className="text-4xl font-bold text-slate-900 mt-3 mb-6">
//               International IP Practitioners Association
//             </h2>

//             <p className="text-gray-600 leading-8 mb-5">
//               The International IP Practitioners Association is committed to
//               building a strong, ethical, and globally connected community of
//               intellectual property practitioners.
//             </p>

//             <p className="text-gray-600 leading-8">
//               The Society provides a platform for professional development,
//               knowledge exchange, policy dialogue, training, and collaboration
//               among members engaged in patents, trademarks, copyrights,
//               industrial designs, innovation management, and intellectual
//               property commercialization.
//             </p>

//             <p className="text-gray-600 leading-8 mt-5">
//               Through workshops, seminars, conferences, training programs, and
//               public awareness initiatives, the Society supports practitioners
//               and stakeholders in understanding, protecting, managing, and
//               commercializing intellectual property effectively.
//             </p>
//           </div>

//           <div>
//             <img
//               src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=900"
//               alt="About Society"
//               className="rounded-3xl shadow-2xl"
//             />
//           </div>
//         </div>
//       </section>

//       {/* Vision Mission */}
//       <section className="py-20 bg-slate-50">
//         <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8">
//           <div className="bg-white rounded-3xl shadow-lg p-10 hover:shadow-2xl transition">
//             <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-6">
//               <Eye className="text-blue-600" size={32} />
//             </div>

//             <h3 className="text-3xl font-bold text-slate-900 mb-5">
//               Our Vision
//             </h3>

//             <p className="text-gray-600 leading-8">
//               To become a leading professional society for intellectual
//               property practitioners by promoting ethical practice,
//               professional competence, global collaboration, and wider
//               awareness of intellectual property as a tool for innovation,
//               research, entrepreneurship, and economic growth.
//             </p>
//           </div>

//           <div className="bg-white rounded-3xl shadow-lg p-10 hover:shadow-2xl transition">
//             <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-6">
//               <Target className="text-green-600" size={32} />
//             </div>

//             <h3 className="text-3xl font-bold text-slate-900 mb-5">
//               Our Mission
//             </h3>

//             <p className="text-gray-600 leading-8">
//               To strengthen the intellectual property ecosystem by providing
//               education, training, networking, advocacy, and professional
//               support to IP practitioners and stakeholders. We promote best
//               practices, ethical conduct, inclusive participation, and
//               innovation through effective use of intellectual property
//               systems.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Features */}
//       <section className="py-16 bg-white">
//         <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
//           {[
//             {
//               icon: <Users size={34} />,
//               title: "Professional Network",
//             },
//             {
//               icon: <BookOpen size={34} />,
//               title: "Continuous Learning",
//             },
//             {
//               icon: <ShieldCheck size={34} />,
//               title: "Ethical Practices",
//             },
//             {
//               icon: <Globe size={34} />,
//               title: "Global Collaboration",
//             },
//           ].map((item, index) => (
//             <div
//               key={index}
//               className="text-center bg-slate-50 rounded-2xl p-8 hover:bg-blue-600 hover:text-white transition duration-300"
//             >
//               <div className="flex justify-center mb-5 text-blue-600">
//                 {item.icon}
//               </div>

//               <h3 className="text-xl font-semibold">{item.title}</h3>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Objectives */}
//       {/* <section className="py-20 bg-slate-100">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="text-center mb-14">
//             <span className="text-blue-600 font-semibold uppercase">
//               What We Aim For
//             </span>

//             <h2 className="text-4xl font-bold text-slate-900 mt-3">
//               Our Objectives
//             </h2>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
//             {objectives.map((item, index) => (
//               <div
//                 key={index}
//                 className="bg-white rounded-2xl p-6 shadow hover:shadow-xl transition flex gap-4"
//               >
//                 <div className="min-w-[45px] h-[45px] rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
//                   {index + 1}
//                 </div>

//                 <div>
//                   <CheckCircle2
//                     className="text-green-500 mb-2"
//                     size={22}
//                   />

//                   <p className="text-gray-700 leading-7">{item}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section> */}

//       {/* Objectives */}
// <section className="py-24 bg-slate-100">
//   <div className="max-w-7xl mx-auto px-6">

//     {/* Header */}
//     <div className="text-center mb-16">
//       <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">
//         What We Aim For
//       </span>
//       <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mt-3">
//         Our Objectives
//       </h2>
//       <div className="w-16 h-1.5 bg-blue-600 rounded-full mx-auto mt-5" />
//     </div>

//     {/* Grid */}
//     <div className="grid md:grid-cols-2 gap-7">
//       {objectives.map((item, index) => (
//         <div
//           key={index}
//           className="group relative bg-white rounded-2xl p-7 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex gap-5"
//         >
//           {/* Accent bar */}
//           <div className="absolute left-0 top-0 h-full w-1.5 bg-blue-600 group-hover:w-2 transition-all duration-300" />

//           {/* Number badge */}
//           <div className="min-w-[52px] h-[52px] rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-blue-600/30 group-hover:scale-105 transition-transform">
//             {String(index + 1).padStart(2, "0")}
//           </div>

//           {/* Content */}
//           <div className="flex-1">
//             <div className="flex items-center gap-2 mb-2">
//               <CheckCircle2 className="text-blue-600" size={18} />
//               <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
//                 Objective {index + 1}
//               </span>
//             </div>
//             <p className="text-gray-700 leading-7 text-[15px]">
//               {item}
//             </p>
//           </div>
//         </div>
//       ))}
//     </div>

//   </div>
// </section>

//       {/* CTA */}
//       <section className="bg-blue-700 py-20">
//         <div className="max-w-5xl mx-auto text-center px-6 text-white">
//           <h2 className="text-4xl font-bold mb-6">
//             Join Our Growing Community
//           </h2>

//           <p className="text-lg text-blue-100 mb-8">
//             Become part of an international network of Intellectual Property
//             professionals committed to innovation, ethical practice, education,
//             and collaboration.
//           </p>
//         <Link to="/member"
//           className="bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition">
//             Become a Member
//           </Link>
        
//         </div>
//       </section>
//     </>
//   );
// };

// export default About;

import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Target,
  Eye,
  Users,
  BookOpen,
  ShieldCheck,
  Globe,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const objectives = [
  {
    text: "To promote high standards of competence, ethics, and professionalism among IP practitioners.",
    category: "Ethics & Governance",
  },
  {
    text: "To provide continuous education, training, and skill development in intellectual property law and practice.",
    category: "Education & Training",
  },
  {
    text: "To create a professional platform for collaboration, networking, and exchange of knowledge among members.",
    category: "Networking & Collaboration",
  },
  {
    text: "To promote best practices in patent drafting, filing, prosecution, IP portfolio management, and commercialization.",
    category: "Education & Training",
  },
  {
    text: "To represent and advocate for the professional interests of IP practitioners before relevant authorities and institutions.",
    category: "Innovation & Advocacy",
  },
  {
    text: "To support innovation, research, startups, and entrepreneurship by spreading awareness about intellectual property protection.",
    category: "Innovation & Advocacy",
  },
  {
    text: "To encourage transparent governance, responsible professional conduct, and fair grievance redressal mechanisms.",
    category: "Ethics & Governance",
  },
  {
    text: "To organize seminars, workshops, conferences, training programs, and public awareness campaigns on intellectual property rights.",
    category: "Networking & Collaboration",
  },
  {
    text: "To ensure inclusivity, diversity, and equal opportunity for IP practitioners across regions and professional backgrounds.",
    category: "Growth & Inclusion",
  },
  {
    text: "To develop digital platforms and professional resources for the sustainable growth of the Society and its members.",
    category: "Growth & Inclusion",
  },
];

const filters = [
  "All",
  "Ethics & Governance",
  "Education & Training",
  "Networking & Collaboration",
  "Innovation & Advocacy",
  "Growth & Inclusion",
];

const features = [
  { icon: Users, title: "Professional Network" },
  { icon: BookOpen, title: "Continuous Learning" },
  { icon: ShieldCheck, title: "Ethical Practices" },
  { icon: Globe, title: "Global Collaboration" },
];

const About = () => {
  const [activeTab, setActiveTab] = useState("vision");
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredObjectives =
    activeFilter === "All"
      ? objectives
      : objectives.filter((o) => o.category === activeFilter);

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative h-[420px] bg-cover bg-center flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1600')",
        }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center scale-105 animate-[heroZoom_14s_ease-out_forwards]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1600')",
          }}
        ></div>
        <div className="absolute inset-0 bg-blue-950/75"></div>

        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]">
            About Us
          </h1>

          <p
            className="max-w-3xl mx-auto text-lg md:text-xl text-gray-200 opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]"
            style={{ animationDelay: "0.15s" }}
          >
            Building a strong, ethical, and globally connected community of
            Intellectual Property professionals.
          </p>
        </div>
      </section>

      {/* About Society */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
          <div className="opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]">
            <span className="text-blue-600 font-semibold uppercase tracking-wider">
              About the Society
            </span>

            <h2 className="text-4xl font-bold text-slate-900 mt-3 mb-6">
              International IP Practitioners Association
            </h2>

            <p className="text-gray-600 leading-8 mb-5">
              The International IP Practitioners Association is committed to
              building a strong, ethical, and globally connected community of
              intellectual property practitioners.
            </p>

            <p className="text-gray-600 leading-8">
              The Society provides a platform for professional development,
              knowledge exchange, policy dialogue, training, and collaboration
              among members engaged in patents, trademarks, copyrights,
              industrial designs, innovation management, and intellectual
              property commercialization.
            </p>

            <p className="text-gray-600 leading-8 mt-5">
              Through workshops, seminars, conferences, training programs, and
              public awareness initiatives, the Society supports practitioners
              and stakeholders in understanding, protecting, managing, and
              commercializing intellectual property effectively.
            </p>
          </div>

          <div className="group relative rounded-3xl overflow-hidden shadow-2xl opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]" style={{ animationDelay: "0.15s" }}>
            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=900"
              alt="About Society"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
        </div>
      </section>

      {/* Vision / Mission Tab Switcher */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          {/* Tab buttons */}
          <div className="flex justify-center gap-3 mb-10">
            <button
              type="button"
              onClick={() => setActiveTab("vision")}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === "vision"
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105"
                  : "bg-white text-slate-600 hover:bg-blue-50 shadow"
              }`}
            >
              <Eye size={18} />
              Our Vision
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("mission")}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === "mission"
                  ? "bg-green-600 text-white shadow-lg shadow-green-600/30 scale-105"
                  : "bg-white text-slate-600 hover:bg-green-50 shadow"
              }`}
            >
              <Target size={18} />
              Our Mission
            </button>
          </div>

          {/* Panel */}
          <div
            key={activeTab}
            className="bg-white rounded-3xl shadow-xl p-10 lg:p-14 opacity-0 animate-[fadeInUp_0.4s_ease-out_forwards]"
          >
            <div
              className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${
                activeTab === "vision" ? "bg-blue-100" : "bg-green-100"
              }`}
            >
              {activeTab === "vision" ? (
                <Eye className="text-blue-600" size={32} />
              ) : (
                <Target className="text-green-600" size={32} />
              )}
            </div>

            <h3 className="text-3xl font-bold text-slate-900 mb-5">
              {activeTab === "vision" ? "Our Vision" : "Our Mission"}
            </h3>

            <p className="text-gray-600 leading-8 text-lg">
              {activeTab === "vision"
                ? "To become a leading professional society for intellectual property practitioners by promoting ethical practice, professional competence, global collaboration, and wider awareness of intellectual property as a tool for innovation, research, entrepreneurship, and economic growth."
                : "To strengthen the intellectual property ecosystem by providing education, training, networking, advocacy, and professional support to IP practitioners and stakeholders. We promote best practices, ethical conduct, inclusive participation, and innovation through effective use of intellectual property systems."}
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
          {features.map(({ icon: Icon, title }, index) => (
            <div
              key={title}
              className="group text-center bg-slate-50 rounded-2xl p-8 hover:bg-blue-600 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl cursor-default opacity-0 animate-[fadeInUp_0.5s_ease-out_forwards]"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex justify-center mb-5 text-blue-600 group-hover:text-white transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6">
                <Icon size={34} />
              </div>

              <h3 className="text-xl font-semibold text-slate-900 group-hover:text-white transition-colors duration-300">
                {title}
              </h3>

              <div className="w-0 group-hover:w-10 h-0.5 bg-white mx-auto mt-4 transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Objectives */}
      <section className="py-24 bg-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-10">
            <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">
              What We Aim For
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mt-3">
              Our Objectives
            </h2>
            <div className="w-16 h-1.5 bg-blue-600 rounded-full mx-auto mt-5" />
          </div>

          {/* Filter chips */}
          <div className="flex flex-wrap justify-center gap-3 mb-14">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/25"
                    : "bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-blue-600"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 gap-7">
            {filteredObjectives.map((item, index) => (
              <div
                key={item.text}
                className="group relative bg-white rounded-2xl p-7 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex gap-5 opacity-0 animate-[fadeInUp_0.4s_ease-out_forwards]"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* Accent bar */}
                <div className="absolute left-0 top-0 h-full w-1.5 bg-blue-600 group-hover:w-2 transition-all duration-300" />

                {/* Number badge */}
                <div className="min-w-[52px] h-[52px] rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-blue-600/30 group-hover:scale-105 transition-transform">
                  {String(objectives.indexOf(item) + 1).padStart(2, "0")}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="text-blue-600" size={18} />
                    <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-gray-700 leading-7 text-[15px]">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {filteredObjectives.length === 0 && (
            <p className="text-center text-slate-500 mt-10">
              No objectives found in this category.
            </p>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-blue-700 py-20">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/5 rounded-full animate-[float_8s_ease-in-out_infinite]"></div>
        <div className="absolute -bottom-16 -right-10 w-56 h-56 bg-white/5 rounded-full animate-[float_10s_ease-in-out_infinite_reverse]"></div>

        <div className="relative z-10 max-w-5xl mx-auto text-center px-6 text-white">
          <h2 className="text-4xl font-bold mb-6">
            Join Our Growing Community
          </h2>

          <p className="text-lg text-blue-100 mb-8">
            Become part of an international network of Intellectual Property
            professionals committed to innovation, ethical practice, education,
            and collaboration.
          </p>

          <Link
            to="/member"
            className="group bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold inline-flex items-center gap-2 hover:bg-gray-100 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
          >
            Become a Member
            <ArrowRight
              size={20}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes heroZoom {
          from { transform: scale(1.08); }
          to { transform: scale(1); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-15px) translateX(10px); }
        }
      `}</style>
    </>
  );
};

export default About;