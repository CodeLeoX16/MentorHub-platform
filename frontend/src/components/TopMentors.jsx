// Purpose: Renders the reusable React Top Mentors interface.
// Flow: Receives props or store state, handles interactions, renders JSX, and exports the component.

import React, { useEffect, useState, useCallback } from "react";
import { NavLink } from "react-router-dom";
import MentorCard from "./MentorCard";
import mentorAPI from "../apiManger/mentor";
import useMentorStore from "../store/mentors";

const selectTopMentors = (mentors = [], count = 4) => {
  if (!Array.isArray(mentors) || mentors.length === 0) return [];
  const pool = [...mentors];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(count, pool.length));
};

const TopMentors = () => {
  const { setMentorsData } = useMentorStore();
  const [topMentors, setTopMentors] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAllMentors = useCallback(async () => {
    setLoading(true);
    try {
      const response = await mentorAPI.getAllMentors();
      const allMentors = response?.data?.mentors || [];
      setMentorsData(allMentors);
      setTopMentors(selectTopMentors(allMentors, 4));
    } catch (error) {
      console.error("Error fetching mentors:", error);
      setTopMentors([]);
    } finally {
      setLoading(false);
    }
  }, [setMentorsData]);

  useEffect(() => {
    fetchAllMentors();
  }, [fetchAllMentors]);

  return (
    <div className="w-full">
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 my-2">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="bg-white rounded-2xl border border-slate-200/90 p-4 h-80 animate-pulse flex flex-col justify-between"
            >
              <div className="bg-slate-200 h-44 rounded-xl w-full" />
              <div className="space-y-2.5 py-2">
                <div className="bg-slate-200 h-4 rounded w-3/4" />
                <div className="bg-slate-200 h-3 rounded w-1/2" />
                <div className="flex gap-1.5 pt-2">
                  <div className="bg-slate-100 h-6 rounded-md w-16" />
                  <div className="bg-slate-100 h-6 rounded-md w-14" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : topMentors.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {topMentors.map((mentor) => (
            <MentorCard mentor={mentor} key={mentor?._id || mentor?.username} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-slate-50 border border-slate-200/90 p-8 text-center space-y-3">
          <p className="text-sm font-semibold text-slate-800">
            No mentors available right now.
          </p>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Check back soon for newly onboarded mentors, or apply to host 1:1
            sessions yourself.
          </p>
          <div className="flex items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={fetchAllMentors}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors"
            >
              Retry
            </button>
            <NavLink
              to="/signup/mentor"
              className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors"
            >
              Become a Mentor
            </NavLink>
          </div>
        </div>
      )}
    </div>
  );
};

export default TopMentors;