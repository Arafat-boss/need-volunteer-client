import { format } from "date-fns";
import React from "react";
import { Link } from "react-router-dom";
import { FiCalendar, FiUsers, FiArrowRight } from "react-icons/fi";

const HCard = ({ post }) => {
  const { _id, url, title, category, deadline, needVolunteer } = post || {};

  return (
    <div className="group card bg-base-100 rounded-2xl overflow-hidden border border-base-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
      {/* Thumbnail */}
      <div className="relative h-48 w-full overflow-hidden bg-base-300">
        <img
          src={url || "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&auto=format&fit=crop&q=80"}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className="badge badge-primary font-semibold text-xs shadow-sm">
            {category || "Volunteer"}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display font-bold text-base sm:text-lg text-base-content group-hover:text-primary transition-colors line-clamp-2">
            {title}
          </h3>

          <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-base-200/80 space-y-2 text-xs text-base-content/70">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-medium">
                <FiUsers className="w-4 h-4 text-primary" />
                Volunteers Needed:
              </span>
              {needVolunteer <= 0 ? (
                <span className="badge badge-error badge-sm font-semibold">Filled</span>
              ) : (
                <span className="badge badge-success badge-sm font-semibold text-white">
                  {needVolunteer} needed
                </span>
              )}
            </div>

            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-medium">
                <FiCalendar className="w-4 h-4 text-secondary" />
                Deadline:
              </span>
              <span className="font-semibold text-base-content">
                {deadline ? format(new Date(deadline), "PP") : "Ongoing"}
              </span>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-4 sm:mt-6 pt-2">
          <Link
            to={`/details/${_id}`}
            className="btn btn-primary w-full rounded-xl flex items-center justify-center gap-2 shadow-sm shadow-primary/20 group-hover:shadow-md"
          >
            <span>View Details</span>
            <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HCard;
