// import React from "react";
// import { Users, CalendarDays } from "lucide-react";
// import heroBackground from "../../assets/media/herobackground.png";
// import { Link } from "react-router-dom";

// const HeroSection = () => {
//   return (
//     <section className="relative min-h-[90vh] flex items-center overflow-hidden">
//       {/* Background Image */}
//       <div
//         className="absolute inset-0 bg-cover bg-center"
//         style={{
//           backgroundImage: `url(${heroBackground})`,
//         }}
//       >
//         {/* Dark Overlay */}
//         <div className="absolute inset-0 bg-gradient-to-r from-[#062147]/95 via-[#062147]/80 to-transparent"></div>
//       </div>

//       {/* Content */}
//       <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 lg:-mt-10">
//         <div className="max-w-xl text-white">
//           {/* Heading */}
//           <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.15]">
//             Empowering IP Professionals.
//             <br />
//             Protecting Innovation.
//             <br />
//             <span className="text-[#F2B544]">
//               Building the Future.
//             </span>
//           </h1>

//           {/* Accent Line */}
//           <div className="w-20 h-1 bg-[#F2B544] mt-4 mb-4"></div>

//           {/* Description */}
//           <p className="text-sm md:text-base text-gray-200 leading-6 max-w-lg">
//             A global platform for IP practitioners to learn,
//             collaborate, advocate, and uphold the highest
//             standards of ethics, competence and professionalism.
//           </p>

//         {/* Buttons */}
// <div className="flex flex-col sm:flex-row gap-3 mt-6">
//   <Link
//     to="/member"
//     className="bg-[#F2B544] hover:bg-[#d89b2b] text-white font-semibold px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all duration-300"
//   >
//     <Users size={18} />
//     Become a Member
//   </Link>


//  <Link
//     to="/programs"
//     className="bg-[#F2B544] hover:bg-[#d89b2b] text-white font-semibold px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all duration-300"
//   >
//     <Users size={18} />
//      Explore Our Programs
//   </Link>


// </div> 
        
//         </div>
//       </div>
//     </section>
//   );
// };

//  export default HeroSection;


import React from "react";
import { Users, CalendarDays, ArrowRight, ChevronDown } from "lucide-react";
import heroBackground from "../../assets/media/herophoto.png";

import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden group/section">
      {/* Background Image with subtle zoom-in on load */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105 animate-[heroZoom_12s_ease-out_forwards]"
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

          {/* Small animated eyebrow badge */}
          <div
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-5 opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]"
            style={{ animationDelay: "0.1s" }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F2B544] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F2B544]"></span>
            </span>
            <span className="text-xs font-medium tracking-wide text-gray-100">
              Trusted by IP professionals worldwide
            </span>
          </div>

          {/* Heading */}
          <h1
            className="text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.15] opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]"
            style={{ animationDelay: "0.25s" }}
          >
            Empowering IP Professionals.
            <br />
            Protecting Innovation.
            <br />
            <span className="text-[#F2B544] relative inline-block">
              Building the Future.
              <span className="absolute left-0 -bottom-1 h-[3px] w-0 bg-[#F2B544]/60 animate-[growLine_1s_ease-out_forwards]" style={{ animationDelay: "1s" }}></span>
            </span>
          </h1>

          {/* Accent Line */}
          <div
            className="w-20 h-1 bg-[#F2B544] mt-4 mb-4 origin-left scale-x-0 opacity-0 animate-[fadeInUp_0.5s_ease-out_forwards]"
            style={{ animationDelay: "0.4s" }}
          ></div>

          {/* Description */}
          <p
            className="text-sm md:text-base text-gray-200 leading-6 max-w-lg opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]"
            style={{ animationDelay: "0.5s" }}
          >
            A global platform for IP practitioners to learn,
            collaborate, advocate, and uphold the highest
            standards of ethics, competence and professionalism.
          </p>

          {/* Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-3 mt-6 opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]"
            style={{ animationDelay: "0.65s" }}
          >
            <Link
              to="/member"
              className="group relative overflow-hidden bg-[#F2B544] hover:bg-[#d89b2b] text-white font-semibold px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-[#F2B544]/0 hover:shadow-xl hover:shadow-[#F2B544]/30 hover:-translate-y-0.5 active:translate-y-0"
            >
              <Users size={18} className="transition-transform duration-300 group-hover:scale-110" />
              <span>Become a Member</span>
              <ArrowRight
                size={16}
                className="transition-all duration-300 -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
              />
            </Link>

            <Link
              to="/programs"
              className="group relative overflow-hidden bg-transparent border-2 border-[#F2B544] hover:bg-[#F2B544]/10 text-white font-semibold px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              <CalendarDays size={18} className="transition-transform duration-300 group-hover:scale-110" />
              <span>Explore Our Programs</span>
              <ArrowRight
                size={16}
                className="transition-all duration-300 -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1 opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]" style={{ animationDelay: "1.1s" }}>
        <span className="text-[10px] uppercase tracking-widest text-gray-300">Scroll</span>
        <ChevronDown size={18} className="text-[#F2B544] animate-bounce" />
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes growLine {
          from { width: 0; opacity: 0; }
          to { width: 100%; opacity: 1; }
        }
        @keyframes heroZoom {
          from { transform: scale(1.08); }
          to { transform: scale(1); }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;