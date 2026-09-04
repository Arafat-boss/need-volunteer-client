import React, { useState } from "react";
import toast from "react-hot-toast";
import { FiMail, FiSend } from "react-icons/fi";
import bg from "../assets/hand.jpg";

const ExtraSection = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    toast.success("Thank you for subscribing to our community updates!");
    setEmail("");
  };

  return (
    <section className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div
        className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl bg-cover bg-center"
        style={{ backgroundImage: `url(${bg})` }}
      >
        {/* Dark / Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/85 to-slate-900/75 backdrop-blur-[2px]" />

        <div className="relative z-10 py-10 sm:py-16 px-5 sm:px-12 lg:px-16 max-w-2xl text-center sm:text-left space-y-5 sm:space-y-6">
          <span className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-primary bg-primary/20 px-3 py-1 rounded-full text-white">
            <FiMail className="w-3.5 h-3.5" />
            Stay Connected
          </span>

          <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-white leading-tight">
            Never Miss An Urgent Call For <span className="text-primary">Volunteers</span>
          </h2>

          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            Subscribe to our weekly dispatch of upcoming events, emergency relief mobilizations, and heartwarming community impact stories.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 pt-2">
            <div className="relative flex-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="w-full px-4 py-3.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white/20 transition-all"
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary rounded-xl px-6 py-3 text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-primary/30"
            >
              <span>Subscribe</span>
              <FiSend className="w-4 h-4" />
            </button>
          </form>

          <p className="text-xs text-gray-400">
            We respect your privacy. Unsubscribe anytime with a single click.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ExtraSection;
