// Purpose: Renders the React Refer Earn page.
// Flow: Loads state or API data, handles interactions, renders JSX, and exports the page.

import React, { useState, useRef } from "react";
import toast from "react-hot-toast";
import { Nav } from "../components/Nav";
import Footer from "../components/Footer";
import useUserStore from "../store/user";
import {
  FiCopy,
  FiCheck,
  FiShare2,
  FiUsers,
  FiAward,
  FiLink,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { HiGift } from "react-icons/hi2";

const DEPLOYED_URL = "https://mentorhub-platform-frontend2.onrender.com";

const REWARD_TIERS = [
  {
    tier: "Starter",
    referrals: "1 – 2 Friends",
    reward: "₹500 Voucher",
    perks: "₹500 Amazon Gift Voucher + 15% off your next 1:1 mentor session",
    highlight: false,
  },
  {
    tier: "Pro Referrer",
    referrals: "3 – 5 Friends",
    reward: "₹2,000 Voucher",
    perks: "₹2,000 Amazon Gift Voucher + 1 Free Resume & Portfolio Review",
    highlight: true,
  },
  {
    tier: "Campus Champion",
    referrals: "6+ Friends",
    reward: "₹5,000+ Cash / Voucher",
    perks: "₹5,000 Reward + Priority 1:1 Mock Interview with Top Mentors",
    highlight: false,
  },
];

const ReferEarn = () => {
  const { user } = useUserStore();
  const [copied, setCopied] = useState(false);
  const referBoxRef = useRef(null);
  const tiersRef = useRef(null);

  const referralCode = user?.username || "MENTORHUB100";
  const referralLink = `${DEPLOYED_URL}/#/signup/student?ref=${encodeURIComponent(
    referralCode
  )}`;
  const whatsappMessage = `Hey! Join me on MentorHub for 1:1 career mentorship, mock interviews, and coding guidance from industry mentors. Sign up using my link:\n\n${referralLink}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      toast.success("Referral link copied to clipboard!");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Failed to copy link. Please copy manually.");
    }
  };

  const handleWhatsAppShare = () => {
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
      whatsappMessage
    )}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 antialiased selection:bg-[#1D4ED8] selection:text-white">
      <Nav />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#EEF4FF] via-[#F8FAFC] to-[#E6EEFF] border-b border-slate-200/70 pt-10 pb-12 px-4 sm:px-6 lg:px-8 sm:pt-14 sm:pb-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-blue-100 text-xs font-semibold text-[#1D4ED8]">
              <HiGift size={14} /> Referral Program
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.12]">
              Refer Friends.{" "}
              <span className="text-[#1D4ED8]">Earn Big Rewards.</span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
              Invite classmates and friends preparing for placements to book a
              1:1 MentorHub session and unlock gift vouchers and free reviews.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection(referBoxRef)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm text-white bg-[#1D4ED8] hover:bg-[#1E40AF] shadow-sm transition-colors"
              >
                <span>Start Referring</span>
                <FiLink size={16} />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection(tiersRef)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 shadow-sm transition-colors"
              >
                View Reward Tiers
              </button>
            </div>
          </div>

          {/* Right Summary Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-md">
              <div className="relative h-52 sm:h-60 w-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                  alt="Students collaborating on MentorHub"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Recent Monthly Payouts
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-slate-950">
                      ₹15,000
                    </span>
                    <span className="text-xs text-slate-500">distributed</span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-semibold text-[#1D4ED8] w-fit">
                  Top Referrer: Amit S.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Referral Link Box */}
      <section ref={referBoxRef} className="px-4 sm:px-6 lg:px-8 py-14">
        <div className="max-w-4xl mx-auto rounded-2xl bg-white border border-slate-200 p-4 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Your Unique Referral Link
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Share directly on WhatsApp or copy the link for your friends.
              </p>
            </div>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-semibold text-[#1D4ED8] w-fit">
              Code: {referralCode}
            </span>
          </div>

          <div className="flex flex-col md:flex-row items-stretch gap-3">
            <div className="flex-1 flex items-center px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800 font-mono overflow-x-auto">
              <span className="truncate select-all">{referralLink}</span>
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-semibold text-sm bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 transition-colors shrink-0"
            >
              {copied ? (
                <>
                  <FiCheck className="text-emerald-600" size={16} />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <FiCopy size={15} />
                  <span>Copy Link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleWhatsAppShare}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm bg-[#25D366] hover:bg-[#1FB858] text-slate-950 transition-colors shrink-0"
            >
              <FaWhatsapp size={18} />
              <span>Share on WhatsApp</span>
            </button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-4 sm:px-6 lg:px-8 pb-14">
        <div className="max-w-5xl mx-auto text-center space-y-2 mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
            How It Works
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
            Three simple steps to earn rewards with your friends.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1D4ED8] flex items-center justify-center">
              <FiShare2 size={18} />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              1. Share Your Link
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Send your link to classmates preparing for internships or campus
              placements.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <FiUsers size={18} />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              2. Friend Books a Session
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              They sign up using your link and complete their first 1:1 mentor
              booking.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <FiAward size={18} />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              3. Unlock Rewards
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Once their session completes, your voucher and bonus credits
              unlock.
            </p>
          </div>
        </div>
      </section>

      {/* Reward Tiers */}
      <section ref={tiersRef} className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8 space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
              Referral Reward Tiers
            </h2>
            <p className="text-sm text-slate-600">
              The more friends you invite, the higher your milestone payout.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REWARD_TIERS.map((item) => (
              <div
                key={item.tier}
                className={`rounded-2xl p-6 border flex flex-col justify-between space-y-5 bg-white shadow-sm ${
                  item.highlight
                    ? "border-2 border-[#1D4ED8] shadow-md"
                    : "border-slate-200"
                }`}
              >
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                    {item.tier}
                  </span>
                  <h3 className="text-2xl font-extrabold text-slate-950">
                    {item.reward}
                  </h3>
                  <p className="text-xs font-semibold text-slate-600">
                    {item.referrals}
                  </p>
                  <p className="text-sm text-slate-600 pt-2 leading-relaxed">
                    {item.perks}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleWhatsAppShare}
                  className="w-full py-2.5 px-4 rounded-lg text-xs font-semibold bg-[#1D4ED8] hover:bg-[#1E40AF] text-white transition-colors flex items-center justify-center gap-2"
                >
                  <FaWhatsapp size={15} />
                  <span>Invite via WhatsApp</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-auto">
        <Footer />
      </div>
    </div>
  );
};

export default ReferEarn;