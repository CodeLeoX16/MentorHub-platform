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
import { HiSparkles, HiGift } from "react-icons/hi2";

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

  // Personalized referral link using your deployed MentorHub URL
  const referralCode = user?.username || "MENTORHUB100";
  // Change this line in frontend/src/page/referEarn.jsx:
  const referralLink = `${DEPLOYED_URL}/#/signup/student?ref=${encodeURIComponent(
  referralCode
  )}`;
  const whatsappMessage = `Hey! 🚀 Join me on MentorHub for 1:1 career mentorship, mock interviews, and coding guidance from top industry mentors. Sign up using my referral link and unlock exclusive session rewards:\n\n${referralLink}`;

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
    <div className="min-h-screen flex flex-col bg-[#0B1120] text-white antialiased selection:bg-orange-500 selection:text-white">
      <Nav />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-14 pb-20 lg:pt-20 lg:pb-24 px-4 sm:px-6 lg:px-8">
        {/* Subtle ambient glow */}
        <div className="pointer-events-none absolute -top-32 left-1/4 w-[500px] h-[350px] bg-orange-500/10 rounded-full blur-[130px]" />
        <div className="pointer-events-none absolute top-20 right-1/4 w-[420px] h-[300px] bg-indigo-500/10 rounded-full blur-[130px]" />

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.12]">
              <span className="block text-white">Refer Friends.</span>
              <span className="block bg-gradient-to-r from-[#FF7A1A] via-[#FF8C38] to-[#FFA64D] bg-clip-text text-transparent">
                Earn Big Rewards!
              </span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
              Help your friends upskill with MentorHub 1:1 mentorship sessions
              and earn Amazon Gift Vouchers for every successful booking. It's a
              win-win! 🎉
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection(referBoxRef)}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-white bg-gradient-to-r from-[#FF6B1A] to-[#FF8A34] shadow-lg shadow-orange-500/30 hover:brightness-110 active:scale-[0.98] transition-all"
              >
                <span>Start Referring</span>
                <FiLink size={16} />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection(tiersRef)}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-slate-200 bg-white/[0.04] hover:bg-white/[0.08] border border-slate-700/80 hover:border-slate-500 transition-all"
              >
                View Reward Tiers
              </button>
            </div>
          </div>

          {/* Right Column: Visual Card + Recent Payouts Widget */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden bg-[#11192C] border border-slate-800/90 shadow-2xl">
              {/* Top Banner Image */}
              <div className="relative h-56 sm:h-64 w-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                  alt="Students collaborating on MentorHub"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#11192C] via-[#11192C]/25 to-transparent" />
              </div>

              {/* Bottom Payouts Stats Bar */}
              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                    RECENT PAYOUTS <span>💸</span>
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-white">
                      ₹15,000
                    </span>
                    <span className="text-xs text-slate-400">this month</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-xs font-medium text-amber-300">
                    <span>🔥</span>
                    <span>Top Referrer: Amit S.</span>
                  </div>
                </div>

                {/* Enrolled Friends Avatars */}
                <div className="flex flex-col sm:items-end gap-2">
                  <div className="flex -space-x-2">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                      alt="Friend 1"
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-[#11192C]"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
                      alt="Friend 2"
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-[#11192C]"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80"
                      alt="Friend 3"
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-[#11192C]"
                    />
                  </div>
                  <p className="text-xs text-slate-300">
                    <strong className="text-white">3 friends</strong> enrolled
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Referral Link & WhatsApp Share Box */}
      <section ref={referBoxRef} className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-4xl mx-auto rounded-2xl bg-gradient-to-br from-[#131C31] to-[#0F172A] border border-slate-800 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                <HiGift className="text-[#FF7A1A]" size={24} />
                Your Unique Referral Link
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Share your MentorHub link directly on WhatsApp or copy it to
                invite friends.
              </p>
            </div>
            {user && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-xs font-semibold text-orange-300 w-fit">
                <HiSparkles /> Code: {referralCode}
              </span>
            )}
          </div>

          {/* Link Input + Copy & WhatsApp Buttons */}
          <div className="flex flex-col md:flex-row items-stretch gap-3">
            <div className="flex-1 flex items-center px-4 py-3 rounded-xl bg-[#0B1120] border border-slate-700/90 text-sm text-slate-200 font-mono overflow-x-auto">
              <span className="truncate select-all">{referralLink}</span>
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-all shrink-0"
            >
              {copied ? (
                <>
                  <FiCheck className="text-emerald-400" size={17} />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <FiCopy size={16} />
                  <span>Copy Link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleWhatsAppShare}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-[#25D366] hover:bg-[#20BD5A] text-slate-950 shadow-lg shadow-emerald-500/20 active:scale-[0.98] transition-all shrink-0"
            >
              <FaWhatsapp size={19} />
              <span>Share on WhatsApp</span>
            </button>
          </div>
        </div>
      </section>

      {/* How the Referral Program Works */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-5xl mx-auto text-center space-y-3 mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            How the Referral Program Works
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            Complete the referral sequence to easily track progress and unlock
            successful eligibility milestone payouts.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-[#11192C] border border-slate-800 p-6 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-orange-500/15 text-[#FF7A1A] flex items-center justify-center font-bold">
              <FiShare2 size={20} />
            </div>
            <h3 className="text-lg font-bold text-white">
              1. Share Your MentorHub Link
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Click <strong className="text-slate-200">Share on WhatsApp</strong>{" "}
              or copy your personal referral URL and send it to friends preparing
              for tech roles.
            </p>
          </div>

          <div className="rounded-2xl bg-[#11192C] border border-slate-800 p-6 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center font-bold">
              <FiUsers size={20} />
            </div>
            <h3 className="text-lg font-bold text-white">
              2. Friend Books a 1:1 Session
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Your friend signs up on MentorHub via your link and books their
              first 1:1 mentorship or mock interview session.
            </p>
          </div>

          <div className="rounded-2xl bg-[#11192C] border border-slate-800 p-6 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center font-bold">
              <FiAward size={20} />
            </div>
            <h3 className="text-lg font-bold text-white">
              3. Unlock Voucher Rewards
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Once their session is completed, your Amazon Gift Voucher and
              bonus mentorship credits unlock automatically.
            </p>
          </div>
        </div>
      </section>

      {/* Reward Tiers Section */}
      <section ref={tiersRef} className="px-4 sm:px-6 lg:px-8 pb-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Referral Reward Tiers
            </h2>
            <p className="text-sm text-slate-400">
              The more friends you invite to MentorHub, the higher your
              milestone payout.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REWARD_TIERS.map((item) => (
              <div
                key={item.tier}
                className={`rounded-2xl p-6 border flex flex-col justify-between space-y-5 ${
                  item.highlight
                    ? "bg-gradient-to-b from-[#1A243D] to-[#11192C] border-[#FF7A1A]/60 shadow-xl shadow-orange-500/10"
                    : "bg-[#11192C] border-slate-800"
                }`}
              >
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#FF7A1A]">
                    {item.tier}
                  </span>
                  <h3 className="text-2xl font-extrabold text-white">
                    {item.reward}
                  </h3>
                  <p className="text-xs font-semibold text-slate-300">
                    {item.referrals}
                  </p>
                  <p className="text-sm text-slate-400 pt-2 leading-relaxed">
                    {item.perks}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleWhatsAppShare}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-white/5 hover:bg-[#25D366] hover:text-slate-950 text-white border border-slate-700 hover:border-[#25D366] transition-all flex items-center justify-center gap-2"
                >
                  <FaWhatsapp size={15} />
                  <span>Invite via WhatsApp</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="mt-auto border-t border-slate-800 bg-[#080D19]">
        <Footer />
      </footer>
    </div>
  );
};

export default ReferEarn;