// Purpose: Renders the reusable React Mentor Card interface.
// Flow: Receives props or store state, handles interactions, renders JSX, and exports the component.

import React from "react";
import { FaUniversity } from "react-icons/fa";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";

const MentorCard = ({ mentor }) => {
  const navigate = useNavigate();

  const onCardClick = () => {
    navigate(`/mentor/${mentor?.username}`);
  };

  const avatarSrc =
    mentor?.photoUrl ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      mentor?.name || "Mentor"
    )}&background=1D4ED8&color=fff&bold=true`;

  const tags = mentor?.profile?.tags?.length ? mentor.profile.tags : ["Mentor"];

  return (
    <article
      onClick={onCardClick}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-blue-300 hover:-translate-y-1 transition-all duration-200 cursor-pointer"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
        <img
          src={avatarSrc}
          alt={`${mentor?.name || "Mentor"}'s avatar`}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

        <div className="absolute top-3 right-3 flex items-center justify-center w-8 h-8 rounded-full bg-white/90 text-slate-900 shadow-sm opacity-90 group-hover:bg-[#1D4ED8] group-hover:text-white transition-colors">
          <HiOutlineArrowUpRight className="text-sm" />
        </div>

        <div className="absolute bottom-3 left-3.5 right-3.5">
          <p className="inline-block text-[11px] font-semibold tracking-wide text-white bg-slate-950/65 backdrop-blur-sm border border-white/15 px-2.5 py-0.5 rounded-md truncate max-w-full">
            {mentor?.profile?.title || "Industry Mentor"}
          </p>
        </div>
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between space-y-4">
        <div className="space-y-1.5">
          <h3 className="text-lg font-bold text-slate-900 tracking-tight truncate group-hover:text-[#1D4ED8] transition-colors">
            {mentor?.name || "Verified Mentor"}
          </h3>

          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <FaUniversity className="shrink-0 text-slate-400" />
            <span className="truncate">
              {mentor?.profile?.college || "Educational Institution"}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100">
          {tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-100 rounded-md group-hover:bg-blue-50 group-hover:text-[#1D4ED8] transition-colors"
            >
              {tag}
            </span>
          ))}
          {tags.length > 3 && (
            <span className="px-2 py-1 text-xs font-medium text-slate-500 bg-slate-50 rounded-md border border-slate-200/70">
              +{tags.length - 3}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default MentorCard;