// import React from "react";
// import {
//   GraduationCap,
//   BookOpen,
//   Users,
//   ShieldCheck,
//   Lightbulb,
// } from "lucide-react";

// const keyAreas = [
//   {
//     icon: <GraduationCap size={34} />,
//     title: "Professional Training",
//     description:
//       "Structured training programs on patents, trademarks, copyrights, designs, IP commercialization, licensing, enforcement, and international filing practices.",
//   },
//   {
//     icon: <BookOpen size={34} />,
//     title: "Knowledge Sharing",
//     description:
//       "Seminars, expert sessions, research discussions, newsletters, policy updates, and practical resources for IP professionals.",
//   },
//   {
//     icon: <Users size={34} />,
//     title: "Networking & Collaboration",
//     description:
//       "A common platform for practitioners, academicians, innovators, startups, law firms, research institutions, and industry members.",
//   },
//   {
//     icon: <ShieldCheck size={34} />,
//     title: "Ethical & Professional Standards",
//     description:
//       "Promotion of responsible IP practice through professional conduct guidelines, best practices, and transparent governance mechanisms.",
//   },
//   {
//     icon: <Lightbulb size={34} />,
//     title: "Innovation & Public Awareness",
//     description:
//       "Awareness programs for students, researchers, entrepreneurs, MSMEs, and startups on the importance of IP protection and commercialization.",
//   },
// ];

// const KeyAreas = () => {
//   return (
//     <section className="bg-white py-16">
//       <div className="max-w-7xl mx-auto px-6">
//         {/* Heading */}
//         <div className="text-center mb-12">
//           <h2 className="text-4xl font-bold text-[#0B2D5B]">
//             Key Areas of Work
//           </h2>
//           <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 rounded-full"></div>
//         </div>

//         {/* Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-gray-200 rounded-lg overflow-hidden shadow-sm">
//           {keyAreas.map((item, index) => (
//             <div
//               key={index}
//               className={`text-center px-6 py-8 bg-white hover:bg-blue-50 transition duration-300 ${
//                 index !== keyAreas.length - 1
//                   ? "border-r border-gray-200"
//                   : ""
//               }`}
//             >
//               <div className="flex justify-center text-[#0B2D5B] mb-4">
//                 {item.icon}
//               </div>

//               <h3 className="text-sm font-bold uppercase text-[#0B2D5B] leading-5 mb-3">
//                 {item.title}
//               </h3>

//               <p className="text-gray-600 text-sm leading-6">
//                 {item.description}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default KeyAreas;

import React, { useState } from "react";
import {
  GraduationCap,
  BookOpen,
  Users,
  ShieldCheck,
  Lightbulb,
  ArrowRight,
} from "lucide-react";

const keyAreas = [
  {
    icon: <GraduationCap size={34} />,
    title: "Professional Training",
    description:
      "Structured training programs on patents, trademarks, copyrights, designs, IP commercialization, licensing, enforcement, and international filing practices.",
  },
  {
    icon: <BookOpen size={34} />,
    title: "Knowledge Sharing",
    description:
      "Seminars, expert sessions, research discussions, newsletters, policy updates, and practical resources for IP professionals.",
  },
  {
    icon: <Users size={34} />,
    title: "Networking & Collaboration",
    description:
      "A common platform for practitioners, academicians, innovators, startups, law firms, research institutions, and industry members.",
  },
  {
    icon: <ShieldCheck size={34} />,
    title: "Ethical & Professional Standards",
    description:
      "Promotion of responsible IP practice through professional conduct guidelines, best practices, and transparent governance mechanisms.",
  },
  {
    icon: <Lightbulb size={34} />,
    title: "Innovation & Public Awareness",
    description:
      "Awareness programs for students, researchers, entrepreneurs, MSMEs, and startups on the importance of IP protection and commercialization.",
  },
];

const KeyAreas = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
          <div className="text-center mb-12 opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]">
          <h2 className="text-4xl font-bold text-gippa-navy">
            Key Areas of Work
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 rounded-full"></div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-gray-200 rounded-lg overflow-hidden shadow-sm">
          {keyAreas.map((item, index) => {
            const isActive = activeIndex === index;
            return (
              <button
                key={index}
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev === index ? null : index))
                }
                className={`group relative text-center px-6 py-8 transition-all duration-300 cursor-pointer opacity-0 animate-[fadeInUp_0.5s_ease-out_forwards] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2D5B]/40 ${
                  index !== keyAreas.length - 1
                    ? "border-r border-gray-200"
                    : ""
                } ${
                    isActive
                      ? "bg-gippa-navy shadow-lg z-10 scale-[1.02]"
                      : "bg-white hover:bg-blue-50 hover:-translate-y-1 hover:shadow-md hover:z-10"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Top accent bar that grows in on hover/active */}
                <span
                  className={`absolute top-0 left-0 h-1 bg-accent transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                ></span>

                  <div
                    className={`flex justify-center mb-4 transition-all duration-300 ${
                      isActive
                        ? "text-accent scale-110"
                        : "text-gippa-navy group-hover:scale-110 group-hover:-translate-y-0.5"
                    }`}
                  >
                  {item.icon}
                </div>

                <h3
                  className={`text-sm font-bold uppercase leading-5 mb-3 transition-colors duration-300 ${
                    isActive ? "text-white" : "text-gippa-navy"
                  }`}
                >
                  {item.title}
                </h3>

                <p
                  className={`text-sm leading-6 transition-colors duration-300 ${
                    isActive ? "text-gray-200" : "text-gray-600"
                  }`}
                >
                  {item.description}
                </p>

                {/* Expand indicator */}
                <div
                  className={`mt-4 flex items-center justify-center gap-1 text-xs font-semibold transition-all duration-300 ${
                    isActive
                      ? "text-accent opacity-100"
                      : "text-gippa-navy opacity-0 group-hover:opacity-100"
                  }`}
                >
                  <span>{isActive ? "Selected" : "Learn more"}</span>
                  <ArrowRight
                    size={14}
                    className={`transition-transform duration-300 ${
                      isActive ? "translate-x-0.5" : "group-hover:translate-x-1"
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default KeyAreas;