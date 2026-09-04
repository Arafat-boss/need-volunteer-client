import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { useNavigate, useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Helmet } from "react-helmet";
import { FiArrowLeft, FiSend, FiUser, FiMail, FiMapPin, FiCalendar, FiHeart } from "react-icons/fi";

const BeAVolunteer = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState({});
  const [startDate, setStartDate] = useState(new Date());
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchAllPost();
  }, [id]);

  const fetchAllPost = async () => {
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_URL}/single-post/${id}`
      );
      setPosts(data || {});
      if (data?.deadline) {
        setStartDate(new Date(data.deadline));
      }
    } catch (err) {
      console.error("Error fetching single post:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const from = e.target;
    const url = from.url.value;
    const title = from.title.value;
    const location = from.location.value;
    const category = from.category.value;
    const description = from.description.value;
    const needVolunteer = parseInt(from.number.value, 10);
    const suggestion = from.suggestion.value;
    const deadline = startDate;

    const organizerEmail = posts.organizerEmail;
    const organizerName = posts.organizerName;

    const addVolunteerRequest = {
      url,
      title,
      location,
      category,
      description,
      deadline,
      needVolunteer,
      suggestion,
      organizerEmail,
      organizerName,
      volunteerEmail: user?.email,
      volunteerName: user?.displayName,
      volunteerPhoto: user?.photoURL,
      user: {
        organizerEmail: posts.organizerEmail,
        name: user?.displayName,
        photo: user?.photoURL,
        volunteerEmail: user?.email,
      },
      status: "requested",
      clickId: id,
    };

    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/request-data`, addVolunteerRequest);
      toast.success("Volunteer Application submitted successfully!");
      navigate("/manage-profile");
    } catch (err) {
      console.error("Failed to submit volunteer request:", err);
      toast.error("Failed to submit request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-6 sm:py-10 bg-base-200/50 min-h-screen">
      <Helmet>
        <title>Apply as Volunteer | {posts.title || "VolunteerVerse"}</title>
      </Helmet>

      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <Link
          to={`/details/${id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-base-content/70 hover:text-primary mb-4 sm:mb-6 transition-colors"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to Details</span>
        </Link>

        <div className="bg-base-100 rounded-2xl sm:rounded-3xl p-4 sm:p-8 sm:p-10 shadow-xl border border-base-200">
          <div className="text-center mb-6 sm:mb-8">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">
              <FiHeart className="w-6 h-6" />
            </div>
            <h1 className="text-xl sm:text-3xl font-display font-extrabold text-base-content">
              Confirm Volunteer Request
            </h1>
            <p className="text-xs sm:text-sm text-base-content/60 mt-1">
              You are applying for: <span className="font-semibold text-primary">{posts.title || "..."}</span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Read-Only Information */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-base-content/70 block mb-1.5">
                  Opportunity Title
                </label>
                <input
                  type="text"
                  name="title"
                  defaultValue={posts.title || ""}
                  readOnly
                  className="input input-bordered w-full rounded-xl bg-base-200 text-base-content font-medium text-sm cursor-not-allowed"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-base-content/70 block mb-1.5">
                  Category
                </label>
                <input
                  type="text"
                  name="category"
                  defaultValue={posts.category || ""}
                  readOnly
                  className="input input-bordered w-full rounded-xl bg-base-200 text-base-content font-medium text-sm cursor-not-allowed"
                />
              </div>
            </div>

            <input type="hidden" name="url" defaultValue={posts.url || ""} />
            <input type="hidden" name="description" defaultValue={posts.description || ""} />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-base-content/70 block mb-1.5">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  defaultValue={posts.location || ""}
                  readOnly
                  className="input input-bordered w-full rounded-xl bg-base-200 text-base-content font-medium text-sm cursor-not-allowed"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-base-content/70 block mb-1.5">
                  Spots Remaining
                </label>
                <input
                  type="number"
                  name="number"
                  defaultValue={posts.needVolunteer || 0}
                  readOnly
                  className="input input-bordered w-full rounded-xl bg-base-200 text-base-content font-medium text-sm cursor-not-allowed"
                />
              </div>
            </div>

            {/* Applicant Details */}
            <div className="p-4 rounded-2xl bg-base-200/50 border border-base-200 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-primary block">
                Your Applicant Information
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <FiUser className="text-base-content/60 w-4 h-4" />
                  <span className="font-semibold text-base-content">{user?.displayName || "Applicant"}</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <FiMail className="text-base-content/60 w-4 h-4" />
                  <span className="text-base-content/80 truncate">{user?.email}</span>
                </div>
              </div>
            </div>

            {/* Suggestion / Note Input */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-base-content/70 block mb-1.5">
                Note or Suggestion for Organizer (Optional)
              </label>
              <textarea
                name="suggestion"
                rows={3}
                placeholder="Share your relevant skills, availability, or any questions..."
                className="textarea textarea-bordered w-full rounded-xl bg-base-100 text-base-content text-sm focus:border-primary"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary w-full rounded-xl py-3 text-base flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
            >
              {isSubmitting ? (
                <span className="loading loading-spinner loading-sm" />
              ) : (
                <>
                  <FiSend className="w-4 h-4" />
                  <span>Request to Volunteer</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BeAVolunteer;
