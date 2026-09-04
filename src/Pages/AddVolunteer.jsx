import React, { useContext, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { FiPlusCircle, FiArrowLeft, FiImage, FiType, FiMapPin, FiUsers, FiTag } from "react-icons/fi";
import ImageUploadInput from "../Components/ImageUploadInput";

const AddVolunteer = () => {
  const { user } = useContext(AuthContext);
  const [startDate, setStartDate] = useState(new Date());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [isUploadingThumbnail, setIsUploadingThumbnail] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isUploadingThumbnail) {
      toast.error("Please wait until thumbnail finishes uploading to ImgBB.");
      return;
    }

    const from = e.target;
    const url = thumbnailUrl || from.url?.value;

    if (!url) {
      toast.error("Please upload a thumbnail image or provide an image URL.");
      return;
    }

    setIsSubmitting(true);
    const title = from.title.value;
    const location = from.location.value;
    const category = from.category.value;
    const description = from.description.value;
    const needVolunteer = parseInt(from.number.value, 10);
    const deadline = startDate;

    const organizerEmail = user?.email;
    const organizerName = user?.displayName;

    const addVolunteer = {
      url,
      title,
      location,
      category,
      description,
      needVolunteer,
      deadline,
      organizerEmail,
      organizerName,
      user: {
        organizerEmail,
        name: user?.displayName,
        photo: user?.photoURL,
      },
    };

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/volunteer-post`,
        addVolunteer,
        { withCredentials: true }
      );
      toast.success("Volunteer Need Post published successfully!");
      navigate("/manage-profile");
    } catch (err) {
      console.error("Failed to add volunteer post:", err);
      toast.error("Failed to publish post. Please check required fields.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-6 sm:py-10 bg-base-200/50 min-h-screen">
      <Helmet>
        <title>Add Volunteer Need Post | VolunteerVerse</title>
      </Helmet>

      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <Link
          to="/manage-profile"
          className="inline-flex items-center gap-2 text-sm font-semibold text-base-content/70 hover:text-primary mb-4 sm:mb-6 transition-colors"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </Link>

        <div className="bg-base-100 rounded-2xl sm:rounded-3xl p-4 sm:p-8 sm:p-10 shadow-xl border border-base-200">
          <div className="text-center mb-6 sm:mb-8">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">
              <FiPlusCircle className="w-6 h-6" />
            </div>
            <h1 className="text-xl sm:text-3xl font-display font-extrabold text-base-content">
              Post a Volunteer Need
            </h1>
            <p className="text-xs sm:text-sm text-base-content/60 mt-1">
              Connect with passionate community volunteers by creating an initiative call.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Title & Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-base-content/70 flex items-center gap-1.5 mb-1.5">
                  <FiType className="text-primary w-3.5 h-3.5" />
                  Post Title *
                </label>
                <input
                  type="text"
                  name="title"
                  placeholder="e.g., Clean Beach Campaign 2026"
                  required
                  className="input input-bordered w-full rounded-xl bg-base-100 text-base-content text-sm focus:border-primary"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-base-content/70 flex items-center gap-1.5 mb-1.5">
                  <FiTag className="text-primary w-3.5 h-3.5" />
                  Category *
                </label>
                <select
                  name="category"
                  required
                  className="select select-bordered w-full rounded-xl bg-base-100 text-base-content text-sm focus:border-primary"
                >
                  <option value="Healthcare">Healthcare & Medical</option>
                  <option value="Education">Education & Tutoring</option>
                  <option value="Environment">Environmental Action</option>
                  <option value="Animal Welfare">Animal Welfare</option>
                  <option value="Disaster Relief">Disaster & Relief</option>
                  <option value="Social Work">Social & Community</option>
                </select>
              </div>
            </div>

            {/* Thumbnail Image via Direct ImgBB Upload / URL */}
            <ImageUploadInput
              label="Thumbnail Image *"
              name="url"
              value={thumbnailUrl}
              onChange={setThumbnailUrl}
              onUploadingChange={setIsUploadingThumbnail}
              dropzoneText="Click to upload or drag & drop initiative thumbnail"
              subtext="PNG, JPG, WEBP up to 10MB (Uploaded to ImgBB)"
              placeholder="https://images.unsplash.com/..."
              required
            />

            {/* Location & Volunteers Needed */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-base-content/70 flex items-center gap-1.5 mb-1.5">
                  <FiMapPin className="text-primary w-3.5 h-3.5" />
                  Location *
                </label>
                <input
                  type="text"
                  name="location"
                  placeholder="e.g., Cox's Bazar, Bangladesh"
                  required
                  className="input input-bordered w-full rounded-xl bg-base-100 text-base-content text-sm focus:border-primary"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-base-content/70 flex items-center gap-1.5 mb-1.5">
                  <FiUsers className="text-primary w-3.5 h-3.5" />
                  Volunteers Needed *
                </label>
                <input
                  type="number"
                  name="number"
                  min="1"
                  placeholder="e.g., 5"
                  required
                  className="input input-bordered w-full rounded-xl bg-base-100 text-base-content text-sm focus:border-primary"
                />
              </div>
            </div>

            {/* Deadline */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-base-content/70 block mb-1.5">
                Application Deadline *
              </label>
              <div className="w-full [&>.react-datepicker-wrapper]:w-full">
                <DatePicker
                  selected={startDate}
                  onChange={(date) => setStartDate(date)}
                  minDate={new Date()}
                  className="input input-bordered w-full rounded-xl bg-base-100 text-base-content text-sm focus:border-primary"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-base-content/70 block mb-1.5">
                Description & Responsibilities *
              </label>
              <textarea
                name="description"
                rows={4}
                placeholder="Describe the mission, tasks, expected duration, and requirements..."
                required
                className="textarea textarea-bordered w-full rounded-xl bg-base-100 text-base-content text-sm focus:border-primary"
              />
            </div>

            {/* Read-Only Organizer Details */}
            <div className="p-4 rounded-2xl bg-base-200/60 border border-base-200">
              <span className="text-xs font-bold uppercase tracking-wider text-primary block mb-2">
                Organizer Credentials (Auto-filled)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-base-content/80">
                <p>
                  <span className="font-semibold text-base-content">Name:</span> {user?.displayName || "N/A"}
                </p>
                <p>
                  <span className="font-semibold text-base-content">Email:</span> {user?.email || "N/A"}
                </p>
              </div>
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
                  <FiPlusCircle className="w-5 h-5" />
                  <span>Publish Volunteer Opportunity</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddVolunteer;
