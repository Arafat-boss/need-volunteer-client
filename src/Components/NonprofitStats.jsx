import React from "react";
import { FaQuoteLeft } from "react-icons/fa";
import img from "../assets/Img.jpg";
import img2 from "../assets/Img2.jpg";

const NonprofitStats = () => {
  return (
    <section className="py-12 sm:py-20 bg-base-200/40 border-b border-base-200 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Stat Item 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-16">
          <div className="space-y-4 sm:space-y-6">
            <span className="text-xs uppercase font-bold tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full inline-block">
              Nonprofit Trust
            </span>
            <div className="space-y-1 sm:space-y-2">
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-primary">
                150K+
              </h2>
              <p className="text-lg sm:text-2xl font-bold text-base-content">
                Nonprofits & Grassroots Initiatives Supported
              </p>
            </div>

            <div className="relative p-4 sm:p-6 rounded-2xl bg-base-100 border border-base-200 shadow-md dark:shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
              <FaQuoteLeft className="text-primary/30 w-6 h-6 sm:w-8 sm:h-8 mb-2" />
              <p className="text-xs sm:text-base text-base-content/80 italic leading-relaxed">
                "VolunteerVerse transformed how we discover passionate advocates. It serves as our direct bridge to connect with people who truly care about our mission."
              </p>
              <div className="mt-3 sm:mt-4 pt-3 border-t border-base-200 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-xs sm:text-sm text-base-content">Sarah Jenkins</p>
                  <p className="text-[11px] sm:text-xs text-base-content/60">Community Outreach Director</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-base-200 bg-base-200 aspect-[4/3]">
            <img
              src={img}
              alt="Community volunteer event"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Stat Item 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-16">
          <div className="order-2 lg:order-1 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-base-200 bg-base-200 aspect-[4/3]">
            <img
              src={img2}
              alt="Youth education volunteer camp"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="order-1 lg:order-2 space-y-4 sm:space-y-6">
            <span className="text-xs uppercase font-bold tracking-widest text-secondary bg-secondary/10 px-3 py-1 rounded-full inline-block">
              Global Participation
            </span>
            <div className="space-y-1 sm:space-y-2">
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-secondary">
                19.2M+
              </h2>
              <p className="text-lg sm:text-2xl font-bold text-base-content">
                Volunteer Hours Connected & Logged
              </p>
            </div>

            <div className="relative p-4 sm:p-6 rounded-2xl bg-base-100 border border-base-200 shadow-md dark:shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
              <FaQuoteLeft className="text-secondary/30 w-6 h-6 sm:w-8 sm:h-8 mb-2" />
              <p className="text-xs sm:text-base text-base-content/80 italic leading-relaxed">
                "We matched with individuals whose skills in education and emergency response delivered immediate relief during our flood rehabilitation campaigns."
              </p>
              <div className="mt-3 sm:mt-4 pt-3 border-t border-base-200 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-xs sm:text-sm text-base-content">Daniel Rahman</p>
                  <p className="text-[11px] sm:text-xs text-base-content/60">Disaster Relief Coordinator</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NonprofitStats;
