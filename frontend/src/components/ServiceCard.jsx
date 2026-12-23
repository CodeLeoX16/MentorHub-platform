// Purpose: Renders the reusable React Service Card interface.
// Flow: Receives props or store state, handles interactions, renders JSX, and exports the component.

import React from "react";
import { FaPhone, FaEdit } from "react-icons/fa";

const ServiceCard = ({ service, onEdit, onToggleActive }) => {
  return (
    <div className="group relative bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200 flex flex-col justify-between">
      <div className="flex flex-col gap-3 mb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <div className="p-2.5 rounded-xl bg-blue-50 text-[#1D4ED8] shrink-0">
            <FaPhone size={16} />
          </div>
          <h3 className="text-base font-bold text-slate-900 tracking-tight truncate">
            {service?.name || "Untitled Service"}
          </h3>
        </div>

        <button
          type="button"
          onClick={onToggleActive}
          disabled={!onToggleActive}
          className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors shrink-0 ${
            service?.active
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"
              : "bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200"
          }`}
        >
          {service?.active ? "Enabled" : "Disabled"}
        </button>
      </div>

      <p className="text-sm text-slate-600 mb-5 line-clamp-2 leading-relaxed">
        {service?.description || "No description provided for this service."}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-3 py-3 sm:px-4 mb-4 bg-slate-50 border border-slate-100 rounded-xl text-sm font-semibold text-slate-800">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-normal text-slate-500">Price:</span>
          <span className="text-[#1D4ED8] font-bold">₹{service?.price || 0}</span>
        </div>
        <div className="hidden h-4 w-px bg-slate-200 sm:block" />
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-normal text-slate-500">Duration:</span>
          <span>{service?.duration || 0} mins</span>
        </div>
      </div>

      <div className="flex items-center justify-end pt-3 border-t border-slate-100">
        <button
          type="button"
          onClick={onEdit}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#1D4ED8] bg-slate-100 hover:bg-blue-50 px-3.5 py-2 rounded-xl transition-colors"
        >
          <FaEdit size={13} />
          <span>Edit Service</span>
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;