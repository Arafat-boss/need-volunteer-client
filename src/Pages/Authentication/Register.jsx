import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../Provider/AuthProvider";
import toast from "react-hot-toast";
import { Helmet } from "react-helmet";
import { FiUser, FiMail, FiLock, FiArrowRight } from "react-icons/fi";
import Img2 from "../../assets/Img2.jpg";
import ImageUploadInput from "../../Components/ImageUploadInput";

const Register = () => {
  const navigate = useNavigate();
  const { registerUser, userUpdateProfile, setUser } = useContext(AuthContext);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [photoUrl, setPhotoUrl] = useState("");
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    const name = form.name.value;
    const photo = photoUrl || form.photo?.value;

    if (isUploadingPhoto) {
      toast.error("Please wait until your image finishes uploading to ImgBB.");
      return;
    }

    if (!photo) {
      toast.error("Please upload a profile photo or enter an image URL.");
      return;
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{6,}$/;
    if (!passwordRegex.test(password)) {
      toast.error(
        "Password must be at least 6 characters, include one uppercase letter and one number."
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const userCredential = await registerUser(email, password);
      await userUpdateProfile({ displayName: name, photoURL: photo });
      if (setUser) {
        setUser({
          ...userCredential?.user,
          displayName: name,
          photoURL: photo,
        });
      }
      toast.success("Account created successfully! Welcome to VolunteerVerse.");
      navigate("/");
    } catch (error) {
      console.error(error.message);
      toast.error(error.message || "Registration failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-base-200">
      <Helmet>
        <title>Register | VolunteerVerse</title>
      </Helmet>

      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-2 bg-base-100 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-base-200">
        {/* Left Feature Panel */}
        <div className="hidden lg:relative lg:flex flex-col justify-end p-12 text-white overflow-hidden">
          <img
            src={Img2}
            alt="Volunteers Empowering Youth"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          <div className="relative z-10 space-y-3">
            <span className="text-xs uppercase font-bold tracking-widest text-primary">
              Join The Cause
            </span>
            <h3 className="text-2xl font-display font-bold leading-snug">
              Every Great Movement Begins With One Willing Hand.
            </h3>
            <p className="text-xs text-gray-300">
              Create your profile to post volunteer requirements or participate in impactful campaigns near you.
            </p>
          </div>
        </div>

        {/* Right Form Section */}
        <div className="p-5 sm:p-8 lg:p-12 flex flex-col justify-between">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full inline-block">
              Get Started
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-base-content mt-3">
              Create Your Account
            </h2>
            <p className="mt-2 text-sm text-base-content/70">
              Become part of a network creating real, positive community change.
            </p>

            <form onSubmit={handleRegister} className="mt-6 space-y-4">
              {/* Full Name */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-base-content/70 flex items-center gap-1.5 mb-1.5">
                  <FiUser className="text-primary w-3.5 h-3.5" />
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  required
                  className="input input-bordered w-full rounded-xl bg-base-100 text-base-content text-sm focus:border-primary"
                />
              </div>

              {/* Email Address */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-base-content/70 flex items-center gap-1.5 mb-1.5">
                  <FiMail className="text-primary w-3.5 h-3.5" />
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  required
                  className="input input-bordered w-full rounded-xl bg-base-100 text-base-content text-sm focus:border-primary"
                />
              </div>

              {/* Password */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-base-content/70 flex items-center gap-1.5 mb-1.5">
                  <FiLock className="text-primary w-3.5 h-3.5" />
                  Password *
                </label>
                <input
                  type="password"
                  name="password"
                  placeholder="•••••••• (Min 6 chars, 1 uppercase, 1 number)"
                  required
                  className="input input-bordered w-full rounded-xl bg-base-100 text-base-content text-sm focus:border-primary"
                />
              </div>

              {/* Profile Photo via Direct ImgBB Upload or URL (At the end) */}
              <ImageUploadInput
                label="Profile Photo *"
                name="photo"
                value={photoUrl}
                onChange={setPhotoUrl}
                onUploadingChange={setIsUploadingPhoto}
                dropzoneText="Click to upload or drag & drop profile photo"
                subtext="PNG, JPG, WEBP up to 10MB (Uploaded to ImgBB)"
                placeholder="https://images.unsplash.com/..."
                required
              />

              <button
                type="submit"
                disabled={isSubmitting || isUploadingPhoto}
                className="btn btn-primary w-full rounded-xl mt-4 text-sm font-semibold flex items-center justify-center gap-2 shadow-md shadow-primary/20"
              >
                {isSubmitting ? (
                  <span className="loading loading-spinner loading-sm" />
                ) : (
                  <>
                    <span>Register Account</span>
                    <FiArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          <p className="mt-6 text-center text-xs text-base-content/70">
            Already have an account?{" "}
            <Link to="/login" className="text-primary font-semibold hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
