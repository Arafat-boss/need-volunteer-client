import { Link, useLocation, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../../Provider/AuthProvider";
import toast from "react-hot-toast";
import { FaGoogle } from "react-icons/fa6";
import { FiMail, FiLock, FiArrowRight } from "react-icons/fi";
import { Helmet } from "react-helmet";
import Img from "../../assets/Img.jpg";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginUser, googleProvider } = useContext(AuthContext);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{6,}$/;
    if (!passwordRegex.test(password)) {
      toast.error(
        "Password must be at least 6 characters, include one uppercase letter and one number."
      );
      setIsSubmitting(false);
      return;
    }

    try {
      await loginUser(email, password);
      toast.success("Welcome back! Login successful.");
      navigate(location?.state ? location.state : "/");
    } catch (error) {
      toast.error("Login failed. Please check your email and password.");
      console.error(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    try {
      await googleProvider();
      toast.success("Google sign-in successful!");
      navigate(location?.state ? location.state : "/");
    } catch (err) {
      toast.error("Google Sign-In failed.");
      console.error(err.message);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-base-200/50">
      <Helmet>
        <title>Login | VolunteerVerse</title>
      </Helmet>

      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-2 bg-base-100 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-base-200">
        {/* Left Form Section */}
        <div className="p-5 sm:p-8 lg:p-12 flex flex-col justify-between">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full inline-block">
              Welcome Back
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-base-content mt-3">
              Sign In to Your Account
            </h2>
            <p className="mt-2 text-sm text-base-content/70">
              Join thousands of volunteers coordinating social impact across the country.
            </p>

            <form onSubmit={handleLogin} className="mt-8 space-y-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-base-content/70 flex items-center gap-1.5 mb-1.5">
                  <FiMail className="text-primary w-3.5 h-3.5" />
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  required
                  className="input input-bordered w-full rounded-xl bg-base-100 text-base-content text-sm focus:border-primary"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-base-content/70 flex items-center gap-1.5 mb-1.5">
                  <FiLock className="text-primary w-3.5 h-3.5" />
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  required
                  className="input input-bordered w-full rounded-xl bg-base-100 text-base-content text-sm focus:border-primary"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary w-full rounded-xl mt-2 text-sm font-semibold flex items-center justify-center gap-2 shadow-md shadow-primary/20"
              >
                {isSubmitting ? (
                  <span className="loading loading-spinner loading-sm" />
                ) : (
                  <>
                    <span>Sign In</span>
                    <FiArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="divider my-6 text-xs text-base-content/50 uppercase tracking-wider">
              Or continue with
            </div>

            <button
              onClick={handleGoogle}
              type="button"
              className="btn btn-outline w-full rounded-xl flex items-center justify-center gap-2 text-sm font-medium border-base-300 hover:bg-base-200 hover:text-base-content"
            >
              <FaGoogle className="text-red-500 w-4 h-4" />
              <span>Continue with Google</span>
            </button>
          </div>

          <p className="mt-8 text-center text-xs text-base-content/70">
            Don't have an account yet?{" "}
            <Link to="/register" className="text-primary font-semibold hover:underline">
              Create an account
            </Link>
          </p>
        </div>

        {/* Right Feature Panel */}
        <div className="hidden lg:relative lg:flex flex-col justify-end p-12 text-white overflow-hidden">
          <img
            src={Img}
            alt="Community Volunteers"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          <div className="relative z-10 space-y-3">
            <span className="text-xs uppercase font-bold tracking-widest text-primary">
              Community Network
            </span>
            <h3 className="text-2xl font-display font-bold leading-snug">
              "Volunteering is the ultimate exercise in democracy."
            </h3>
            <p className="text-xs text-gray-300">
              Join over 19 million volunteers taking action for health, education, and environmental resilience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
