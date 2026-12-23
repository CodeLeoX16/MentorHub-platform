// Purpose: Renders the React Dashboard page.
// Flow: Loads state or API data, handles interactions, renders JSX, and exports the page.

import React, { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import DashboardNavbar from "../../components/DashboardNavbar";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const Dashboard = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 antialiased">
      <DashboardNavbar />

      <div className="flex flex-1 min-w-0">
        {/* Sidebar for desktop / slide-over drawer for mobile */}
        <aside
          aria-label="Dashboard navigation"
          className={`fixed bottom-0 left-0 top-16 z-40 w-72 max-w-[85vw] bg-white border-r border-slate-200/80 shadow-lg transform transition-transform duration-200 ease-out lg:static lg:z-auto lg:w-64 lg:shrink-0 lg:shadow-none lg:translate-x-0 ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 lg:hidden">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Navigation
            </span>
            <button
              type="button"
              aria-label="Close sidebar"
              onClick={() => setMobileOpen(false)}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100"
            >
              <HiX size={18} />
            </button>
          </div>
          <Sidebar />
        </aside>

        {/* Content area */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          <div className="flex items-center justify-between mb-4 lg:hidden">
            <button
              type="button"
              aria-label="Open sidebar"
              aria-expanded={mobileOpen}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-slate-800 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <HiMenuAlt3 size={18} />
              <span className="text-sm font-semibold">Menu</span>
            </button>
          </div>

          <div className="max-w-7xl mx-auto">{children}</div>
        </main>

        {/* Backdrop for mobile */}
        {mobileOpen && (
          <div
            aria-hidden="true"
            className="fixed inset-0 z-30 bg-slate-950/40 backdrop-blur-[1px] lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;