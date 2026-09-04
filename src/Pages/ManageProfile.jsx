import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { format } from "date-fns";
import ManageTable from "../Components/ManageTable";
import { Helmet } from "react-helmet";
import { CgLayoutGridSmall, CgLayoutList } from "react-icons/cg";
import RequestTabel from "../Components/RequestTabel";
import {
  FiPlusCircle,
  FiFileText,
  FiSend,
  FiCalendar,
  FiUsers,
  FiCamera,
  FiEdit2,
  FiUser,
  FiX,
  FiCheck
} from "react-icons/fi";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import ImageUploadInput from "../Components/ImageUploadInput";

const ManageProfile = () => {
  const { user, userUpdateProfile } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [request, setRequest] = useState([]);
  const [isGrid, setIsGrid] = useState(false);
  const [isGridRequest, setIsGridRequest] = useState(false);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [loadingRequests, setLoadingRequests] = useState(true);

  // Profile Edit Modal State
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [editName, setEditName] = useState("");
  const [editPhotoUrl, setEditPhotoUrl] = useState("");
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

  useEffect(() => {
    if (user?.email) {
      fetchPosts();
      fetchRequest();
    }
  }, [user?.email]);

  const fetchPosts = async () => {
    setLoadingPosts(true);
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_URL}/post/${user?.email}`,
        { withCredentials: true }
      );
      setPosts(Array.isArray(data) ? data : []);
    } catch (err) {
      setPosts([]);
    } finally {
      setLoadingPosts(false);
    }
  };

  const fetchRequest = async () => {
    setLoadingRequests(true);
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_URL}/requests/${user?.email}`,
        { withCredentials: true }
      );
      setRequest(Array.isArray(data) ? data : []);
    } catch (err) {
      setRequest([]);
    } finally {
      setLoadingRequests(false);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!editPhotoUrl) {
      toast.error("Please upload or provide a profile photo.");
      return;
    }
    setIsUpdatingProfile(true);
    try {
      await userUpdateProfile({
        displayName: editName.trim() || user?.displayName || "Volunteer",
        photoURL: editPhotoUrl,
      });
      toast.success("Profile updated successfully! Your photo is now active.");
      setIsEditProfileOpen(false);
    } catch (err) {
      console.error("Profile update failed:", err);
      toast.error("Failed to update profile. Please try again.");
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  return (
    <div className="py-6 sm:py-10 bg-base-200/50 min-h-screen">
      <Helmet>
        <title>My Dashboard & Manage Posts | VolunteerVerse</title>
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 bg-base-100 p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl border border-base-200 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 sm:gap-5">
            <div className="relative group shrink-0">
              <img
                src={user?.photoURL || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                alt={user?.displayName || "Profile"}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-2 ring-primary/40 ring-offset-2 ring-offset-base-100 shadow-md"
              />
              <button
                type="button"
                onClick={() => {
                  setEditName(user?.displayName || "");
                  setEditPhotoUrl(user?.photoURL || "");
                  setIsEditProfileOpen(true);
                }}
                className="absolute -bottom-1 -right-1 p-1.5 rounded-lg bg-primary hover:bg-primary/90 text-white shadow-md hover:scale-110 transition-transform"
                title="Update Profile Photo"
              >
                <FiCamera className="w-3.5 h-3.5" />
              </button>
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full inline-block">
                Volunteer Dashboard
              </span>
              <h1 className="text-xl sm:text-3xl font-display font-extrabold text-base-content mt-2">
                Welcome Back, {user?.displayName || "Volunteer"}!
              </h1>
              <p className="text-xs sm:text-sm text-base-content/60 mt-0.5 break-all">
                {user?.email}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center sm:justify-end gap-2.5 sm:gap-3 w-full md:w-auto">
            <button
              type="button"
              onClick={() => {
                setEditName(user?.displayName || "");
                setEditPhotoUrl(user?.photoURL || "");
                setIsEditProfileOpen(true);
              }}
              className="btn btn-outline btn-sm rounded-xl flex-1 sm:flex-initial flex items-center justify-center gap-2 border-base-300 hover:bg-base-200"
            >
              <FiEdit2 className="w-3.5 h-3.5 text-primary" />
              <span>Edit Profile</span>
            </button>
            <Link
              to="/add-volunteer"
              className="btn btn-primary btn-sm rounded-xl flex-1 sm:flex-initial flex items-center justify-center gap-2 shadow-md shadow-primary/20"
            >
              <FiPlusCircle className="w-4 h-4" />
              <span>Post New Need</span>
            </Link>
          </div>
        </div>

        {/* Executive Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div className="p-6 rounded-2xl bg-base-100 border border-base-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <FiFileText className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-base-content/60">
                My Published Needs
              </p>
              <h3 className="text-3xl font-display font-bold text-base-content">{posts.length}</h3>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-base-100 border border-base-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
              <FiSend className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-base-content/60">
                My Volunteer Applications
              </p>
              <h3 className="text-3xl font-display font-bold text-base-content">{request.length}</h3>
            </div>
          </div>
        </div>

        {/* Section 1: My Published Posts */}
        <section className="bg-base-100 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-base-200 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-base-200">
            <div>
              <h2 className="text-lg sm:text-xl font-display font-bold text-base-content">
                My Volunteer Need Posts
              </h2>
              <p className="text-xs text-base-content/60 mt-0.5">
                Initiatives you have created and organized
              </p>
            </div>
            <div className="flex items-center gap-3 self-end sm:self-auto">
              <span className="badge badge-primary badge-sm font-semibold">{posts.length} Posts</span>
              <button
                onClick={() => setIsGrid(!isGrid)}
                aria-label="Toggle layout"
                className="p-2 rounded-lg bg-base-200 hover:bg-base-300 text-base-content/80 transition-colors"
                title={isGrid ? "Switch to Table View" : "Switch to Grid View"}
              >
                {isGrid ? <CgLayoutList size={22} /> : <CgLayoutGridSmall size={22} />}
              </button>
            </div>
          </div>

          {loadingPosts ? (
            <div className="py-12 text-center">
              <span className="loading loading-spinner loading-md text-primary" />
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-base-content/60 text-sm">You haven't posted any volunteer needs yet.</p>
              <Link to="/add-volunteer" className="btn btn-outline btn-sm btn-primary rounded-xl mt-4">
                Create First Post
              </Link>
            </div>
          ) : isGrid ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
              {posts.map((post) => (
                <div key={post._id} className="card bg-base-200/60 rounded-2xl overflow-hidden border border-base-300">
                  <figure className="h-36 w-full">
                    <img
                      src={post.url || "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&auto=format&fit=crop&q=80"}
                      alt={post.title}
                      className="h-full w-full object-cover"
                    />
                  </figure>
                  <div className="p-4 space-y-2">
                    <span className="badge badge-primary badge-xs">{post.category}</span>
                    <h3 className="font-bold text-sm text-base-content truncate">{post.title}</h3>
                    <div className="text-xs text-base-content/60 flex items-center justify-between pt-2 border-t border-base-300">
                      <span>{post.deadline ? format(new Date(post.deadline), "PP") : "No date"}</span>
                      <span className="font-semibold text-primary">{post.needVolunteer} Needed</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto mt-6 -mx-4 sm:mx-0 px-4 sm:px-0">
              <table className="table w-full min-w-[640px]">
                <thead className="bg-base-200 text-base-content/70 text-xs uppercase tracking-wider">
                  <tr>
                    <th>Title</th>
                    <th>Organizer</th>
                    <th>Deadline</th>
                    <th>Needed</th>
                    <th>Category</th>
                    <th>Delete</th>
                    <th>Edit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-base-200 text-sm">
                  {posts.map((post) => (
                    <ManageTable
                      key={post._id}
                      post={post}
                      fetchPosts={fetchPosts}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Section 2: My Volunteer Requests */}
        <section className="bg-base-100 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-base-200 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-base-200">
            <div>
              <h2 className="text-lg sm:text-xl font-display font-bold text-base-content">
                My Volunteer Requests
              </h2>
              <p className="text-xs text-base-content/60 mt-0.5">
                Applications you have submitted to participate in other opportunities
              </p>
            </div>
            <div className="flex items-center gap-3 self-end sm:self-auto">
              <span className="badge badge-secondary badge-sm font-semibold">{request.length} Requests</span>
              <button
                onClick={() => setIsGridRequest(!isGridRequest)}
                aria-label="Toggle layout"
                className="p-2 rounded-lg bg-base-200 hover:bg-base-300 text-base-content/80 transition-colors"
                title={isGridRequest ? "Switch to Table View" : "Switch to Grid View"}
              >
                {isGridRequest ? <CgLayoutList size={22} /> : <CgLayoutGridSmall size={22} />}
              </button>
            </div>
          </div>

          {loadingRequests ? (
            <div className="py-12 text-center">
              <span className="loading loading-spinner loading-md text-secondary" />
            </div>
          ) : request.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-base-content/60 text-sm">You haven't submitted any volunteer applications yet.</p>
              <Link to="/all-post" className="btn btn-outline btn-sm btn-secondary rounded-xl mt-4">
                Explore Opportunities
              </Link>
            </div>
          ) : isGridRequest ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
              {request.map((req) => (
                <div key={req._id} className="card bg-base-200/60 rounded-2xl overflow-hidden border border-base-300">
                  <figure className="h-36 w-full">
                    <img
                      src={req.url || "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&auto=format&fit=crop&q=80"}
                      alt={req.title}
                      className="h-full w-full object-cover"
                    />
                  </figure>
                  <div className="p-4 space-y-2">
                    <span className="badge badge-secondary badge-xs">{req.category}</span>
                    <h3 className="font-bold text-sm text-base-content truncate">{req.title}</h3>
                    <div className="text-xs text-base-content/60 flex items-center justify-between pt-2 border-t border-base-300">
                      <span>{req.deadline ? format(new Date(req.deadline), "PP") : "No date"}</span>
                      <span className="badge badge-warning badge-xs">Requested</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto mt-6 -mx-4 sm:mx-0 px-4 sm:px-0">
              <table className="table w-full min-w-[640px]">
                <thead className="bg-base-200 text-base-content/70 text-xs uppercase tracking-wider">
                  <tr>
                    <th>Opportunity</th>
                    <th>Organizer Email</th>
                    <th>Deadline</th>
                    <th>Needed</th>
                    <th>Category</th>
                    <th>Cancel</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-base-200 text-sm">
                  {request.map((req) => (
                    <RequestTabel
                      key={req._id}
                      req={req}
                      fetchRequest={fetchRequest}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {/* Edit Profile Modal */}
      {isEditProfileOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-base-100 rounded-2xl sm:rounded-3xl max-w-md w-full p-5 sm:p-8 shadow-2xl border border-base-200 animate-fadeIn">
            <div className="flex items-center justify-between pb-4 border-b border-base-200 mb-5">
              <h3 className="font-display font-bold text-lg text-base-content flex items-center gap-2">
                <FiEdit2 className="text-primary w-5 h-5" />
                Update Profile
              </h3>
              <button
                type="button"
                onClick={() => setIsEditProfileOpen(false)}
                className="p-1.5 rounded-lg hover:bg-base-200 text-base-content/60"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-base-content/70 flex items-center gap-1.5 mb-1.5">
                  <FiUser className="text-primary w-3.5 h-3.5" />
                  Display Name
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Your Full Name"
                  required
                  className="input input-bordered w-full rounded-xl bg-base-100 text-base-content text-sm focus:border-primary"
                />
              </div>

              <ImageUploadInput
                label="Profile Photo *"
                name="editPhoto"
                value={editPhotoUrl}
                onChange={setEditPhotoUrl}
                dropzoneText="Upload new profile picture"
                subtext="Direct ImgBB cloud upload (PNG, JPG)"
                required
              />

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditProfileOpen(false)}
                  disabled={isUpdatingProfile}
                  className="btn btn-ghost btn-sm rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdatingProfile}
                  className="btn btn-primary btn-sm rounded-xl flex items-center gap-1.5 shadow-md shadow-primary/20"
                >
                  {isUpdatingProfile ? (
                    <span className="loading loading-spinner loading-xs" />
                  ) : (
                    <>
                      <FiCheck className="w-4 h-4" />
                      <span>Save Changes</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageProfile;
