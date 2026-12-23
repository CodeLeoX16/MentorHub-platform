// Purpose: Renders the React Success Page page.
// Flow: Loads state or API data, handles interactions, renders JSX, and exports the page.

import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { HiCheckCircle, HiHome } from "react-icons/hi2";

const SuccessPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate("/"), 10000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <Layout>
      <div className="flex items-center justify-center min-h-[70vh] text-center">
        <div className="max-w-md w-full p-6 sm:p-10 bg-white border border-slate-200 rounded-3xl shadow-sm space-y-6">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-50 text-emerald-600 mx-auto border border-emerald-100">
            <HiCheckCircle size={40} />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              Booking Confirmed
            </h1>
            <p className="text-sm font-semibold text-[#1D4ED8]">
              Your 1:1 session is on the calendar.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed pt-1">
              We&apos;ve sent the meeting link and schedule details to your
              registered email address.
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

export default SuccessPage;