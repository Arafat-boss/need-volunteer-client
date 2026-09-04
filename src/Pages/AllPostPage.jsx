import axios from "axios";
import { format } from "date-fns";
import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { Link, useSearchParams } from "react-router-dom";
import { FiSearch, FiX, FiCalendar, FiUsers, FiMapPin, FiArrowRight, FiSliders } from "react-icons/fi";

const AllPostPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlSearch = searchParams.get("search") || "";
  const [search, setSearch] = useState(urlSearch);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("deadline");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Sync state if URL search query changes
  useEffect(() => {
    setSearch(urlSearch);
  }, [urlSearch]);

  useEffect(() => {
    const fetchAllPosts = async () => {
      setLoading(true);
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/all-volunteer`,
          { params: { search: search.trim() } }
        );
        setPosts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching posts:", error);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(() => {
      fetchAllPosts();
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearch(val);
    if (val.trim()) {
      setSearchParams({ search: val.trim() });
    } else {
      setSearchParams({});
    }
  };

  const handleClearSearch = () => {
    setSearch("");
    setSearchParams({});
  };

  // Filter by category
  const filteredPosts = posts
    .filter((post) => {
      if (selectedCategory === "all") return true;
      return post.category?.toLowerCase() === selectedCategory.toLowerCase();
    })
    .sort((a, b) => {
      if (sortBy === "deadline") {
        return new Date(a.deadline) - new Date(b.deadline);
      }
      if (sortBy === "volunteers") {
        return (b.needVolunteer || 0) - (a.needVolunteer || 0);
      }
      return 0;
    });

  const categories = ["all", "Healthcare", "Education", "Environment", "Animal Welfare", "Disaster Relief", "Social Work"];

  return (
    <div className="py-8 sm:py-12 bg-base-200/50 min-h-screen">
      <Helmet>
        <title>All Volunteer Opportunities | VolunteerVerse</title>
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-10">
          <span className="text-xs uppercase font-bold tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full inline-block">
            Explore Opportunities
          </span>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-display font-extrabold text-base-content mt-3">
            Find Your Passion & <span className="text-primary">Volunteer</span>
          </h1>
          <p className="mt-2 sm:mt-3 text-sm sm:text-base text-base-content/70">
            Browse through active initiatives looking for volunteers. Search by job title, cause, or keywords.
          </p>
        </div>

        {/* Search & Filter Controls Bar */}
        <div className="bg-base-100 rounded-2xl p-4 sm:p-6 shadow-md border border-base-200 mb-6 sm:mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 sm:gap-4 items-stretch md:items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:max-w-md">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40 w-5 h-5" />
              <input
                type="text"
                value={search}
                onChange={handleSearchChange}
                placeholder="Search by opportunity title..."
                className="w-full pl-11 pr-10 py-3 rounded-xl bg-base-200 border border-transparent focus:border-primary focus:bg-base-100 text-base-content text-sm outline-none transition-all"
              />
              {search && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-base-content/40 hover:text-base-content"
                >
                  <FiX className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sorting and Results Count */}
            <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
              <span className="text-sm font-medium text-base-content/60">
                {filteredPosts.length} {filteredPosts.length === 1 ? "Opportunity" : "Opportunities"}
              </span>

              <div className="flex items-center gap-2">
                <FiSliders className="text-primary w-4 h-4" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort by"
                  className="select select-sm select-bordered rounded-xl bg-base-200 text-base-content text-xs font-semibold focus:outline-none"
                >
                  <option value="deadline">Sort: Upcoming Deadline</option>
                  <option value="volunteers">Sort: Most Volunteers Needed</option>
                </select>
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-2 scrollbar-none text-xs">
            <span className="text-base-content/60 font-semibold uppercase text-[11px] tracking-wider shrink-0 mr-1">
              Category:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full capitalize font-medium transition-all shrink-0 ${
                  selectedCategory.toLowerCase() === cat.toLowerCase()
                    ? "bg-primary text-primary-content shadow-xs"
                    : "bg-base-200 hover:bg-base-300 text-base-content/80"
                }`}
              >
                {cat === "all" ? "All Categories" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Opportunities Grid / Loading / Empty State */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="card bg-base-100 shadow-sm border border-base-200 animate-pulse">
                <div className="h-48 bg-base-300 rounded-t-2xl" />
                <div className="p-6 space-y-3">
                  <div className="h-5 bg-base-300 rounded w-3/4" />
                  <div className="h-4 bg-base-300 rounded w-1/2" />
                  <div className="h-4 bg-base-300 rounded w-full" />
                  <div className="h-10 bg-base-300 rounded-xl mt-4" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="text-center py-16 px-4 bg-base-100 rounded-2xl border border-base-200 shadow-sm max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
              <FiSearch className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-base-content">No volunteer posts found</h3>
            <p className="text-sm text-base-content/60 mt-1 max-w-xs mx-auto">
              {search
                ? `No opportunities matching "${search}". Try searching with different keywords.`
                : "There are currently no opportunities listed in this category."}
            </p>
            {search && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="mt-5 btn btn-primary btn-sm rounded-xl"
              >
                Reset Search Filter
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <div
                key={post._id}
                className="group card bg-base-100 rounded-2xl overflow-hidden border border-base-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Card Thumbnail */}
                <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-base-300">
                  <img
                    src={post.url || "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&auto=format&fit=crop&q=80"}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="badge badge-primary font-medium shadow-sm">
                      {post.category || "General"}
                    </span>
                  </div>
                  {post.location && (
                    <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-xs text-white text-xs px-2.5 py-1 rounded-lg flex items-center gap-1.5 font-medium">
                      <FiMapPin className="w-3.5 h-3.5 text-primary" />
                      <span className="truncate max-w-[200px]">{post.location}</span>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="font-display font-bold text-base sm:text-lg text-base-content group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h2>

                    <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-base-200/80 space-y-2 text-xs text-base-content/70">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 font-medium">
                          <FiUsers className="w-4 h-4 text-primary" />
                          Volunteers Needed:
                        </span>
                        {post.needVolunteer <= 0 ? (
                          <span className="badge badge-error badge-sm font-semibold">Filled</span>
                        ) : (
                          <span className="badge badge-success badge-sm font-semibold text-white">
                            {post.needVolunteer} spots open
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 font-medium">
                          <FiCalendar className="w-4 h-4 text-secondary" />
                          Deadline:
                        </span>
                        <span className="font-semibold text-base-content">
                          {post.deadline ? format(new Date(post.deadline), "PP") : "Ongoing"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <div className="mt-4 sm:mt-6 pt-2">
                    <Link
                      to={`/details/${post._id}`}
                      className="btn btn-primary w-full rounded-xl flex items-center justify-center gap-2 shadow-sm shadow-primary/20 group-hover:shadow-md"
                    >
                      <span>View Opportunity</span>
                      <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AllPostPage;
