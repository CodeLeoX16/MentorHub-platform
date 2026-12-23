// Purpose: Renders the reusable React Dashboard Navbar interface.
// Flow: Receives props or store state, handles interactions, renders JSX, and exports the component.

import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { removeToken } from "../helper";
import useUserStore from "../store/user";
import { FiLogOut } from "react-icons/fi";
import logo from "../assets/logo-no-background.png";

const DashboardNavbar = () => {
  const navigate = useNavigate();
  const { setUser } = useUserStore();

  const onButtonClick = () => {
    removeToken();
    setUser(null);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
        <NavLink to="/" className="inline-flex min-w-0 items-center gap-2.5 group">
          <img
            src={logo}
            alt="MentorHub"
            className="h-7 w-auto shrink-0 object-contain sm:h-8"
          />
          <span className="hidden text-xs font-semibold uppercase px-2 py-0.5 rounded-md bg-blue-50 text-[#1D4ED8] border border-blue-200 sm:inline-flex">
            Dashboard
          </span>
        </NavLink>

        <button
          type="button"
          onClick={onButtonClick}
          className="flex shrink-0 items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition-colors sm:px-4"
        >
          <span>Log Out</span>
          <FiLogOut className="text-base text-rose-500" />
        </button>
      </div>
    </header>
  );
};

export default DashboardNavbar;