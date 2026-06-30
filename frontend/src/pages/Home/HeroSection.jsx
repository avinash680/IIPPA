import React from "react";
import { Users, CalendarDays } from "lucide-react";
import heroBackground from "../../assets/media/herobackground.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroBackground})`,
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#062147]/95 via-[#062147]/80 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 lg:-mt-10">
        <div className="max-w-xl text-white">
          {/* Heading */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.15]">
            Empowering IP Professionals.
            <br />
            Protecting Innovation.
            <br />
            <span className="text-[#F2B544]">
              Building the Future.
            </span>
          </h1>

          {/* Accent Line */}
          <div className="w-20 h-1 bg-[#F2B544] mt-4 mb-4"></div>

          {/* Description */}
          <p className="text-sm md:text-base text-gray-200 leading-6 max-w-lg">
            A global platform for IP practitioners to learn,
            collaborate, advocate, and uphold the highest
            standards of ethics, competence and professionalism.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button className="bg-[#F2B544] hover:bg-[#d89b2b] text-white font-semibold px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all duration-300">
              <Users size={18} />
              Become a Member
            </button>

            <button className="border border-white hover:bg-white hover:text-[#062147] text-white font-semibold px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all duration-300">
              <CalendarDays size={18} />
              Explore Our Programs
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;