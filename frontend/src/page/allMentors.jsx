// Purpose: Renders the React All Mentors page.
// Flow: Loads state or API data, handles interactions, renders JSX, and exports the page.

import React, { useEffect, useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import useMentorStore from "../store/mentors";
import MentorCard from "../components/MentorCard";
import mentorAPI from "../apiManger/mentor";
import Layout from "../components/Layout";
import { HiMagnifyingGlass, HiOutlineUserGroup } from "react-icons/hi2";

const CATEGORY_KEYWORDS = {
  career: ["career", "leadership", "growth", "guidance"],
  resume: ["resume", "portfolio", "cv", "review"],
  interview: ["interview", "mock", "dsa", "coding"],
  dsa: ["dsa", "algorithms", "leetcode", "codeforces", "c++", "java"],
  development: ["fullstack", "full-stack", "backend", "react", "node", "web"],
  ai: ["ai", "ml", "machine learning", "data science", "python", "llm"],
};

const AllMentors = () => {
  const { mentorsData, setMentorsData } = useMentorStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);

  const initialQuery = searchParams.get("search") || "";
  const category = (searchParams.get("category") || "").toLowerCase();
  const [searchQuery, setSearchQuery] = useState(initialQuery);

  useEffect(() => {
    setSearchQuery(searchParams.get("search") || "");
  }, [searchParams]);

  useEffect(() => {
    const fetchAllMentors = async () => {
      setLoading(true);
      try {
        const response = await mentorAPI.getAllMentors();
        const allMentors = response?.data?.mentors || [];
        setMentorsData(allMentors);
      } catch (error) {
        console.error("Error fetching mentors:", error);
      } finally {
        setLoading(false);
      }
    };

    if (mentorsData.length === 0) {
      fetchAllMentors();
    }
  }, [mentorsData, setMentorsData]);

  const filteredMentors = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const keywords = CATEGORY_KEYWORDS[category] || [];

    return mentorsData.filter((mentor) => {
      const name = mentor?.name?.toLowerCase() || "";
      const title = mentor?.profile?.title?.toLowerCase() || "";
      const college = mentor?.profile?.college?.toLowerCase() || "";
      const bio = mentor?.profile?.bio?.toLowerCase() || "";
      const tags = (mentor?.profile?.tags || []).join(" ").toLowerCase();
      const haystack = `${name} ${title} ${college} ${bio} ${tags}`;

      const matchesSearch = !query || haystack.includes(query);
      const matchesCategory =
        !category ||
        keywords.length === 0 ||
        keywords.some((kw) => haystack.includes(kw));

      return matchesSearch && matchesCategory;
    });
  }, [mentorsData, searchQuery, category]);

  const handleClearFilters = () => {
    setSearchQuery("");
    setSearchParams({});
  };

  return (
    <Layout>
      <div className="max-w-7xl px-4 sm:px-6 lg:px-8 py-10 mx-auto space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1D4ED8] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
            <HiOutlineUserGroup className="text-sm" /> Verified Directory
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Book Your Session Now
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Pick a mentor who has actually shipped what you&apos;re building,
            and book a focused 1-on-1 call.
          </p>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="relative w-full max-w-xl">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
              <HiMagnifyingGlass size={20} />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, expertise, tech stack, or college..."
              className="w-full h-12 pl-11 pr-4 text-sm text-slate-900 bg-white border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 focus:border-[#1D4ED8] transition-all placeholder:text-slate-400"
            />
          </div>

          {category && (
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <span>
                Track: <strong className="capitalize text-slate-900">{category}</strong>
              </span>
              <button
                type="button"
                onClick={handleClearFilters}
                className="text-[#1D4ED8] font-semibold hover:underline"
              >
                Reset
              </button>
            </div>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 my-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div
                key={n}
                className="bg-white rounded-2xl border border-slate-200 p-4 h-80 animate-pulse flex flex-col justify-between"
              >
                <div className="bg-slate-200 h-44 rounded-xl w-full" />
                <div className="space-y-2 py-2">
                  <div className="bg-slate-200 h-4 rounded w-3/4" />
                  <div className="bg-slate-200 h-3 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredMentors.length > 0 ? (
              filteredMentors.map((mentor) => (
                <MentorCard key={mentor?._id} mentor={mentor} />
              ))
            ) : (
              <div className="col-span-full py-16 text-center space-y-3 bg-white border border-slate-200/90 rounded-2xl">
                <p className="text-slate-700 font-medium">
                  No mentors match your current filter.
                </p>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="px-4 py-2 text-xs font-semibold text-[#1D4ED8] bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AllMentors;