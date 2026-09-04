import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HCard from "./HCard";
import { FiArrowRight } from "react-icons/fi";

const HomeCards = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_URL}/volunteer/limit`,
        { withCredentials: true }
      );
      setPosts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching limited posts:", err);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-12 sm:py-20 bg-base-200/50 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full inline-block">
            Immediate Impact
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-base-content mt-3">
            Urgent Needs A <span className="text-primary">Volunteer</span>
          </h2>
          <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-base-content/70">
            These essential initiatives are seeking immediate help. Join hands and make a difference before the deadline closes.
          </p>
        </div>

        {/* Posts Grid / Loading State */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="card bg-base-100 shadow-sm border border-base-200 animate-pulse h-96 rounded-2xl" />
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-12 bg-base-100 rounded-2xl border border-base-200">
            <p className="text-base-content/60">No urgent posts currently available.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <HCard post={post} key={post._id} />
            ))}
          </div>
        )}

        {/* Footer CTA */}
        <div className="text-center mt-8 sm:mt-12">
          <Link
            to="/all-post"
            className="inline-flex items-center justify-center w-full sm:w-auto gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm bg-base-100 hover:bg-primary text-base-content hover:text-primary-content border border-base-300 hover:border-primary shadow-sm hover:shadow-lg transition-all duration-200"
          >
            <span>Explore All Volunteer Posts</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeCards;