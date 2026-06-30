import React from "react";
import {
  GraduationCap,
  BookOpen,
  Users,
  ShieldCheck,
  Lightbulb,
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
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#0B2D5B]">
            Key Areas of Work
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 rounded-full"></div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-gray-200 rounded-lg overflow-hidden shadow-sm">
          {keyAreas.map((item, index) => (
            <div
              key={index}
              className={`text-center px-6 py-8 bg-white hover:bg-blue-50 transition duration-300 ${
                index !== keyAreas.length - 1
                  ? "border-r border-gray-200"
                  : ""
              }`}
            >
              <div className="flex justify-center text-[#0B2D5B] mb-4">
                {item.icon}
              </div>

              <h3 className="text-sm font-bold uppercase text-[#0B2D5B] leading-5 mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600 text-sm leading-6">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyAreas;