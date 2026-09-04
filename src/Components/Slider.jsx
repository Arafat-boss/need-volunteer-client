import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";

import slider1 from "../assets/s1.jpg";
import slider2 from "../assets/s2.jpg";
import slider3 from "../assets/s3.jpg";
import slider4 from "../assets/s4.jpg";

const Slider = () => {
  return (
    <section className="relative w-full overflow-hidden bg-base-300">
      {/* Hero Overlay */}
      <div className="absolute inset-0 z-20 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 pointer-events-none">
        <div className="max-w-3xl w-full text-center pointer-events-auto">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-medium mb-4 shadow-lg animate-fadeIn">
            <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
            <span>Empowering Communities Across the Globe</span>
          </div>

          {/* Hero Heading */}
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-tight drop-shadow-md">
            Connect. Volunteer. <br />
            <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-yellow-400 bg-clip-text text-transparent">
              Make a Real Difference.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-3 sm:mt-4 text-xs sm:text-base md:text-lg text-gray-200 font-normal max-w-2xl mx-auto drop-shadow px-2">
            Discover thousands of inspiring non-profit initiatives looking for passionate volunteers just like you.
          </p>

          {/* Action CTAs */}
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-xs sm:max-w-md mx-auto">
            <Link
              to="/all-post"
              className="w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl bg-gradient-to-r from-primary to-amber-500 hover:from-primary/90 hover:to-amber-600 text-white font-semibold text-sm sm:text-base shadow-xl shadow-primary/30 transition-all duration-200 hover:scale-[1.02] active:scale-95 text-center"
            >
              Explore Opportunities
            </Link>
            <Link
              to="/add-volunteer"
              className="w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm sm:text-base backdrop-blur-md border border-white/20 shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-95 text-center"
            >
              Post Volunteer Need
            </Link>
          </div>
        </div>
      </div>

      {/* Background Carousel */}
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        effect="fade"
        speed={1000}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        pagination={{ clickable: true, dynamicBullets: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        className="h-[460px] sm:h-[560px] lg:h-[660px] w-full"
      >
        {[slider1, slider2, slider3, slider4].map((slideImg, index) => (
          <SwiperSlide key={index} className="relative">
            <img
              src={slideImg}
              alt={`Volunteer Initiative ${index + 1}`}
              loading={index === 0 ? "eager" : "lazy"}
              className="w-full h-full object-cover object-center"
            />
            {/* Rich Gradient Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/35" />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Slider;
