// Purpose: Renders the reusable React Service Card User Side interface.
// Flow: Receives props or store state, handles interactions, renders JSX, and exports the component.

import React from "react";
import { useNavigate } from "react-router-dom";
import {
  HiOutlineVideoCamera,
  HiCurrencyRupee,
  HiArrowRight,
} from "react-icons/hi2";

const ServiceCardUserSide = ({ service, username }) => {
  const navigate = useNavigate();

  const onCardClick = () => {
    if (!username || !service?._id) return;
    navigate(`/mentor/${username}/${service._id}`);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onCardClick();
    }
  };

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onCardClick}
      onKeyDown={onKeyDown}
      className="group relative bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-md hover:border-blue-300 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col justify-between focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/30"
    >
      <div className="space-y-4">
        {/* Service Title & Optional Description */}
        <div className="space-y-1.5">
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#1D4ED8] transition-colors tracking-tight">
            {service?.name || "Mentorship Session"}
          </h3>
          {service?.description && (
            <p className="text-xs sm:text-sm text-slate-500 line-clamp-2 leading-relaxed">
              {service.description}
            </p>
          )}
        </div>

        {/* Duration & Price Pill */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5 p-3.5 bg-slate-50 border border-slate-200/70 rounded-xl group-hover:bg-blue-50/50 group-hover:border-blue-100 transition-colors">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white border border-slate-200/80 rounded-xl text-[#1D4ED8] shadow-xs">
              <HiOutlineVideoCamera size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">
                {service?.duration || 30} mins
              </p>
              <p className="text-xs text-slate-500 font-medium">
                1-on-1 Video Meeting
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-semibold text-slate-900 bg-white border border-slate-200 rounded-full group-hover:bg-[#1D4ED8] group-hover:text-white group-hover:border-[#1D4ED8] shadow-xs transition-colors shrink-0">
            <span className="flex items-center">
              <HiCurrencyRupee className="text-base mr-0.5" />
              {service?.price || 0}
            </span>
            <HiArrowRight className="text-xs transition-transform group-hover:translate-x-0.5" />
          </div>
        </div>
      </div>
    </article>
  );
};

export default ServiceCardUserSide;