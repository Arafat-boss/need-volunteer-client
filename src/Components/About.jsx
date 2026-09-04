import React from "react";
import { FiArrowRight, FiCheckCircle, FiHeart, FiGlobe, FiTarget } from "react-icons/fi";
import { Link } from "react-router-dom";
import img from "../assets/about.jpg";

const About = () => {
  const highlights = [
    {
      icon: <FiTarget className="w-5 h-5 text-primary" />,
      title: "Youth Leadership",
      description: "Empowering the next generation through hands-on community service and civic leadership.",
    },
    {
      icon: <FiHeart className="w-5 h-5 text-rose-500" />,
      title: "Inclusive Support",
      description: "Committing to diversity, equity, and dignity for every community we serve.",
    },
    {
      icon: <FiGlobe className="w-5 h-5 text-emerald-500" />,
      title: "Sustainable Impact",
      description: "Delivering community-driven programs that create lasting positive change.",
    },
  ];

  return (
    <section className="py-12 sm:py-20 bg-base-200 border-b border-base-200 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-16">
          {/* Image Column */}
          <div className="relative group">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-base-200 bg-base-300 aspect-[4/3]">
              <img
                src={img}
                alt="Volunteers collaborating together"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>

            {/* Experience Floating Badge */}
            <div className="absolute bottom-3 right-3 sm:-bottom-6 sm:right-6 max-w-[calc(100%-1.5rem)] bg-base-100/95 backdrop-blur-md p-3 sm:p-5 rounded-xl sm:rounded-2xl shadow-xl border border-base-200 flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-lg sm:text-xl shrink-0">
                12+
              </div>
              <div>
                <p className="font-display font-bold text-base-content text-xs sm:text-base">Years of Service</p>
                <p className="text-[11px] sm:text-xs text-base-content/60">Founded in 2011 to empower communities</p>
              </div>
            </div>
          </div>

          {/* Text Column */}
          <div className="space-y-5 sm:space-y-6">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full inline-block">
                About Our Movement
              </span>
              <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-base-content mt-3 leading-tight">
                Building Resilient Communities Through <span className="text-primary">Volunteerism</span>
              </h2>
            </div>

            <p className="text-base-content/70 text-sm sm:text-base leading-relaxed">
              Volunteer for Bangladesh (VBD) was founded by visionary individuals committed to creating positive civic transformation. We believe volunteering is the most accessible catalyst for solving critical community challenges.
            </p>

            {/* Value Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-1 sm:pt-2">
              {highlights.map((item, idx) => (
                <div key={idx} className="p-3.5 sm:p-4 rounded-xl bg-base-100 border border-base-200 shadow-sm hover:shadow-md transition-all">
                  <div className="mb-2">{item.icon}</div>
                  <h4 className="font-bold text-xs sm:text-sm text-base-content">{item.title}</h4>
                  <p className="text-[11px] sm:text-xs text-base-content/60 mt-1 leading-snug">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 sm:pt-4 flex flex-wrap items-center gap-4">
              <Link
                to="/all-post"
                className="btn btn-primary rounded-xl px-6 w-full sm:w-auto flex items-center justify-center gap-2 shadow-md shadow-primary/20"
              >
                <span>Get Involved Today</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
