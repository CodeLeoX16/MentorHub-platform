// Purpose: Renders the React Page Not Found page.
// Flow: Loads state or API data, handles interactions, renders JSX, and exports the page.

import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { HiHome, HiExclamationTriangle } from "react-icons/hi2";

const PageNotFound = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
        <div className="max-w-md w-full p-6 sm:p-8 bg-white border border-slate-200 rounded-3xl shadow-sm space-y-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-50 text-[#1D4ED8] mx-auto">
            <HiExclamationTriangle size={32} />
          </div>

          <div className="space-y-2">
            <h1 className="text-6xl font-black text-[#1D4ED8] tracking-tight">
              404
            </h1>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Page Not Found
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              This route isn&apos;t available yet. Head back to the homepage to
              browse mentors or manage your bookings.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="w-full py-3.5 px-6 font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2"
          >
            <HiHome className="text-lg" />
            <span>Back to Homepage</span>
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default PageNotFound;