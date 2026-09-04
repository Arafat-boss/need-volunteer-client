import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiHome } from "react-icons/fi";
import { Helmet } from "react-helmet";

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-base-100 text-base-content min-h-screen flex items-center justify-center p-4 sm:p-6">
      <Helmet>
        <title>404 - Page Not Found | VolunteerVerse</title>
      </Helmet>

      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12">
        <div className="space-y-5 sm:space-y-6 text-center lg:text-left">
          <span className="text-xs uppercase font-bold tracking-widest text-error bg-error/10 px-3.5 py-1.5 rounded-full inline-block">
            Error 404
          </span>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-base-content leading-tight">
            Lost Your Way in the Community?
          </h1>
          <p className="text-sm sm:text-base text-base-content/70 max-w-md mx-auto lg:mx-0">
            The page you're searching for seems to have moved, been deleted, or never existed in the first place.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
            <button
              onClick={() => navigate(-1)}
              className="btn btn-outline rounded-xl flex items-center justify-center gap-2 text-sm font-semibold"
            >
              <FiArrowLeft className="w-4 h-4" />
              <span>Go Back</span>
            </button>
            <Link
              to="/"
              className="btn btn-primary rounded-xl flex items-center justify-center gap-2 text-sm font-semibold shadow-md shadow-primary/20"
            >
              <FiHome className="w-4 h-4" />
              <span>Return to Homepage</span>
            </Link>
          </div>
        </div>

        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-base-200 bg-base-200 aspect-[4/3]">
          <img
            src="https://images.unsplash.com/photo-1579208575657-c595a05383b7?w=800&auto=format&fit=crop&q=80"
            alt="Page not found"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default ErrorPage;
