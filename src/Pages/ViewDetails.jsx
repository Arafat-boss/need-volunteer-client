import { format } from "date-fns";
import React from "react";
import { Helmet } from "react-helmet";
import { Link, useLoaderData } from "react-router-dom";
import { FiCalendar, FiUsers, FiMapPin, FiMail, FiUser, FiArrowLeft, FiHeart } from "react-icons/fi";

const ViewDetails = () => {
  const details = useLoaderData();
  const {
    _id,
    url,
    title,
    location,
    category,
    description,
    needVolunteer,
    deadline,
    organizerEmail,
    organizerName,
  } = details || {};

  return (
    <div className="py-6 sm:py-10 bg-base-200/50 min-h-screen">
      <Helmet>
        <title>{title ? `${title} | Details` : "Opportunity Details | VolunteerVerse"}</title>
      </Helmet>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          to="/all-post"
          className="inline-flex items-center gap-2 text-sm font-semibold text-base-content/70 hover:text-primary mb-4 sm:mb-6 transition-colors"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to All Opportunities</span>
        </Link>

        {/* Main Details Card */}
        <div className="bg-base-100 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-base-200">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Image */}
            <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[320px] lg:min-h-full bg-base-300">
              <img
                src={url || "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&auto=format&fit=crop&q=80"}
                alt={title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                <span className="badge badge-primary font-semibold text-xs sm:text-sm shadow-md">
                  {category || "Volunteer Opportunity"}
                </span>
              </div>
              {location && (
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 bg-black/60 backdrop-blur-md text-white px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs flex items-center gap-2 font-medium">
                  <FiMapPin className="text-primary w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span className="truncate">{location}</span>
                </div>
              )}
            </div>

            {/* Right Column: Information & Actions */}
            <div className="lg:col-span-7 p-4 sm:p-8 lg:p-10 flex flex-col justify-between space-y-5 sm:space-y-6">
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs uppercase font-bold tracking-wider text-primary">
                    Active Initiative
                  </span>
                  {needVolunteer <= 0 ? (
                    <span className="badge badge-error text-xs font-bold">Positions Filled</span>
                  ) : (
                    <span className="badge badge-success text-white text-xs font-bold">
                      {needVolunteer} Spots Available
                    </span>
                  )}
                </div>

                <h1 className="text-xl sm:text-3xl font-display font-extrabold text-base-content leading-tight">
                  {title}
                </h1>

                <p className="text-sm sm:text-base text-base-content/80 leading-relaxed whitespace-pre-line">
                  {description}
                </p>

                {/* Metadata Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-base-200">
                  <div className="p-3.5 rounded-xl bg-base-200/70 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <FiUsers className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-base-content/60">Volunteers Needed</p>
                      <p className="font-bold text-sm text-base-content">{needVolunteer || 0}</p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-base-200/70 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-secondary/10 text-secondary">
                      <FiCalendar className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-base-content/60">Application Deadline</p>
                      <p className="font-bold text-sm text-base-content">
                        {deadline ? format(new Date(deadline), "PP") : "Open"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Organizer Contact Card */}
                <div className="p-4 rounded-2xl bg-base-200/40 border border-base-200 space-y-2">
                  <span className="text-xs uppercase tracking-wider font-semibold text-base-content/60">
                    Organizer Information
                  </span>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-base-content">
                    <div className="flex items-center gap-2">
                      <FiUser className="text-primary w-4 h-4" />
                      <span className="font-medium">{organizerName || "Community Organizer"}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-base-content/70">
                      <FiMail className="text-secondary w-4 h-4" />
                      <span>{organizerEmail || "Not specified"}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-base-200">
                {needVolunteer <= 0 ? (
                  <button
                    disabled
                    className="btn btn-disabled w-full rounded-xl py-3"
                  >
                    Volunteer Limit Reached
                  </button>
                ) : (
                  <Link
                    to={`/volunteer/${_id}`}
                    className="btn btn-primary w-full rounded-xl py-3 text-base flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:shadow-xl"
                  >
                    <FiHeart className="w-5 h-5" />
                    <span>Be a Volunteer Now</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewDetails;
