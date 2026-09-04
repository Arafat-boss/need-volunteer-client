import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/rb_48263.png";
import { FiGithub, FiTwitter, FiLinkedin, FiFacebook, FiHeart } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-base-200 text-base-content border-t border-base-300 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10">
          {/* Brand Col */}
          <div className="sm:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center shadow-md shadow-orange-500/20">
                <img className="w-6 h-6 object-contain" src={logo} alt="Volunteer Logo" />
              </div>
              <span className="font-display font-extrabold text-xl tracking-tight bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 bg-clip-text text-transparent">
                Volunteer<span className="text-base-content">Verse</span>
              </span>
            </Link>
            <p className="text-sm text-base-content/70 max-w-sm leading-relaxed">
              Empowering grassroots communities and nonprofits to connect with motivated volunteers. Together, we turn empathy into measurable positive action.
            </p>
            <div className="flex items-center gap-3 text-base-content/70 pt-2">
              <a href="#" aria-label="GitHub" className="p-2.5 rounded-xl bg-base-100 hover:bg-primary hover:text-white transition-all shadow-xs">
                <FiGithub className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Twitter" className="p-2.5 rounded-xl bg-base-100 hover:bg-primary hover:text-white transition-all shadow-xs">
                <FiTwitter className="w-4 h-4" />
              </a>
              <a href="#" aria-label="LinkedIn" className="p-2.5 rounded-xl bg-base-100 hover:bg-primary hover:text-white transition-all shadow-xs">
                <FiLinkedin className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Facebook" className="p-2.5 rounded-xl bg-base-100 hover:bg-primary hover:text-white transition-all shadow-xs">
                <FiFacebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-base-content">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-base-content/70">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/all-post" className="hover:text-primary transition-colors">All Opportunities</Link>
              </li>
              <li>
                <Link to="/add-volunteer" className="hover:text-primary transition-colors">Post Need</Link>
              </li>
              <li>
                <Link to="/manage-profile" className="hover:text-primary transition-colors">My Dashboard</Link>
              </li>
            </ul>
          </div>

          {/* Popular Causes */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-base-content">
              Causes
            </h4>
            <ul className="space-y-2 text-sm text-base-content/70">
              <li>
                <Link to="/all-post?search=Healthcare" className="hover:text-primary transition-colors">Healthcare</Link>
              </li>
              <li>
                <Link to="/all-post?search=Education" className="hover:text-primary transition-colors">Education & Youth</Link>
              </li>
              <li>
                <Link to="/all-post?search=Environment" className="hover:text-primary transition-colors">Environment</Link>
              </li>
              <li>
                <Link to="/all-post?search=Disaster" className="hover:text-primary transition-colors">Emergency Relief</Link>
              </li>
            </ul>
          </div>

          {/* Legal / Info */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-base-content">
              Platform
            </h4>
            <ul className="space-y-2 text-sm text-base-content/70">
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Security Guidelines</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-base-300 flex flex-col sm:flex-row items-center justify-between text-xs text-base-content/60 gap-4 text-center sm:text-left">
          <p>© {new Date().getFullYear()} VolunteerVerse. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <FiHeart className="text-error w-3.5 h-3.5" /> for community impact
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
