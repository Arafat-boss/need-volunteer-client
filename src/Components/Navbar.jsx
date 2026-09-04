import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../Provider/AuthProvider";
import logo from "../assets/rb_48263.png";
import { FiMoon, FiSun, FiMenu, FiX, FiPlusCircle, FiUser, FiLogOut, FiLayers } from "react-icons/fi";

const Navbar = () => {
  const { user, signOutUser } = useContext(AuthContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const navLinkClasses = ({ isActive }) =>
    `px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
      isActive
        ? "bg-primary/10 text-primary font-semibold border-b-2 border-primary"
        : "text-base-content/80 hover:text-primary hover:bg-base-200"
    }`;

  const navLinks = (
    <>
      <li>
        <NavLink to="/" onClick={() => setMobileMenuOpen(false)} className={navLinkClasses}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/all-post" onClick={() => setMobileMenuOpen(false)} className={navLinkClasses}>
          All Volunteer Posts
        </NavLink>
      </li>
      {user && (
        <>
          <li>
            <NavLink to="/add-volunteer" onClick={() => setMobileMenuOpen(false)} className={navLinkClasses}>
              Add Post
            </NavLink>
          </li>
          <li>
            <NavLink to="/manage-profile" onClick={() => setMobileMenuOpen(false)} className={navLinkClasses}>
              My Dashboard
            </NavLink>
          </li>
        </>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-base-100/85 border-b border-base-200/80 shadow-xs transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform duration-200 shrink-0">
              <img className="w-5 h-5 sm:w-6 sm:h-6 object-contain" src={logo} alt="Volunteer Logo" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 bg-clip-text text-transparent">
                Volunteer<span className="text-base-content">Verse</span>
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase font-semibold tracking-wider text-base-content/50 -mt-1 hidden xs:block">
                Community Impact
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <ul className="flex items-center gap-0.5 lg:gap-1 menu-horizontal text-xs lg:text-sm">
              {navLinks}
            </ul>
          </nav>

          {/* Right Action Items: Theme Switcher & Profile / Auth Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 sm:p-2.5 rounded-xl bg-base-200 hover:bg-base-300 text-base-content/80 hover:text-primary transition-all duration-200 focus:outline-none"
              title={`Switch to ${theme === "light" ? "Dark" : "Light"} mode`}
            >
              {theme === "light" ? (
                <FiMoon className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 rotate-0 hover:-rotate-12" />
              ) : (
                <FiSun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 transition-transform duration-300 rotate-0 hover:rotate-45" />
              )}
            </button>

            {/* User Avatar or Auth Buttons */}
            {user ? (
              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost btn-circle avatar ring-2 ring-primary/30 ring-offset-2 ring-offset-base-100 focus:outline-none hover:scale-105 transition-all w-9 h-9 sm:w-10 sm:h-10"
                >
                  <div className="w-9 sm:w-10 rounded-full">
                    <img
                      referrerPolicy="no-referrer"
                      alt={user?.displayName || "User avatar"}
                      src={user?.photoURL || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"}
                    />
                  </div>
                </div>

                <ul
                  tabIndex={0}
                  className="menu menu-sm dropdown-content mt-3 z-50 p-3 shadow-xl bg-base-100 border border-base-200 rounded-2xl w-60 sm:w-64 max-w-[calc(100vw-2rem)] divide-y divide-base-200 space-y-1"
                >
                  <li className="px-2 py-2 pointer-events-none">
                    <div className="flex flex-col p-0">
                      <p className="font-semibold text-sm text-base-content">{user?.displayName || "Volunteer"}</p>
                      <p className="text-xs text-base-content/60 truncate max-w-[200px]">{user?.email}</p>
                    </div>
                  </li>
                  <div className="pt-1">
                    <li>
                      <Link to="/add-volunteer" className="flex items-center gap-2 py-2">
                        <FiPlusCircle className="text-primary w-4 h-4" />
                        <span>Add Volunteer Post</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="/manage-profile" className="flex items-center gap-2 py-2">
                        <FiLayers className="text-primary w-4 h-4" />
                        <span>Manage My Posts</span>
                      </Link>
                    </li>
                  </div>
                  <div className="pt-1">
                    <li>
                      <button
                        onClick={signOutUser}
                        className="flex items-center gap-2 text-error hover:bg-error/10 py-2 w-full font-medium"
                      >
                        <FiLogOut className="w-4 h-4" />
                        <span>Logout</span>
                      </button>
                    </li>
                  </div>
                </ul>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-semibold rounded-xl text-base-content/80 hover:text-primary hover:bg-base-200 transition-all duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-semibold rounded-xl bg-primary text-primary-content hover:bg-primary/90 shadow-md shadow-primary/20 transition-all duration-200"
                >
                  Register
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-base-200 hover:bg-base-300 text-base-content focus:outline-none"
              aria-label="Open mobile menu"
            >
              {mobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-base-200 animate-fadeIn">
            <ul className="flex flex-col gap-2">
              {navLinks}
              {!user && (
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-base-200">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn btn-outline btn-sm rounded-xl"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn btn-primary btn-sm rounded-xl"
                  >
                    Register
                  </Link>
                </div>
              )}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
