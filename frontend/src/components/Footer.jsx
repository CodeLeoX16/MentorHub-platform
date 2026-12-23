// Purpose: Renders the reusable React Footer interface.
// Flow: Receives props or store state, handles interactions, renders JSX, and exports the component.

import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import toast from "react-hot-toast";
import { FaGithub, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import {
  HiChevronRight,
  HiSquares2X2,
  HiInformationCircle,
  HiEnvelope,
  HiMapPin,
  HiPaperAirplane,
  HiHeart,
} from "react-icons/hi2";
import logo from "../assets/logo-no-background.png";

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "Mentors", to: "/mentors" },
  { label: "Services", to: "/dashboard/services" },
  { label: "Bookings", to: "/dashboard/bookings" },
  { label: "About Us", to: "/#about-section" },
];

const SUPPORT_LINKS = [
  { label: "FAQs", to: "/#faq-section" },
  { label: "Contact Us", to: "/refer-earn" },
  { label: "Help Center", to: "/dashboard/bookings" },
  { label: "Terms of Service", to: "/" },
  { label: "Privacy Policy", to: "/" },
];

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      toast.error("Please enter your email address.");
      return;
    }
    toast.success("Subscribed to MentorHub updates!");
    setEmail("");
  };

  return (
    <footer className="relative w-full text-white overflow-hidden bg-transparent">
      {/* Layered Royal-Blue Wave Top */}
      <div className="relative w-full leading-none bg-transparent select-none pointer-events-none">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="w-full h-16 sm:h-24 lg:h-28 block"
        >
          <path
            d="M0,48 C240,115 480,10 760,56 C1040,102 1240,18 1440,42 L1440,120 L0,120 Z"
            fill="#1D4ED8"
            fillOpacity="0.45"
          />
          <path
            d="M0,74 C280,124 540,34 820,72 C1080,108 1280,46 1440,68 L1440,120 L0,120 Z"
            fill="#002B8A"
          />
        </svg>
      </div>

      {/* Main Footer Body */}
      <div className="bg-gradient-to-b from-[#002B8A] via-[#002270] to-[#001852]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
            {/* Brand Logo & Tagline */}
            <div className="lg:col-span-4 space-y-4">
              <NavLink to="/" className="inline-flex items-center group">
                <img
                  src={logo}
                  alt="MentorHub logo"
                  className="h-10 w-auto object-contain brightness-0 invert opacity-95 group-hover:opacity-100 transition-opacity"
                />
              </NavLink>
              <p className="text-sm text-blue-100/90 max-w-xs leading-relaxed">
                Bridging the gap between learners and industry experts.
              </p>

              {/* Social Icons */}
              <div className="flex items-center gap-3 pt-1">
                <a
                  href="https://github.com/CodeLeoX16"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-9 h-9 rounded-full border border-white/35 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-colors"
                >
                  <FaGithub size={16} />
                </a>
                <a
                  href="https://www.linkedin.com/in/somnath-bhunia-3b300b328/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full border border-white/35 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-colors"
                >
                  <FaLinkedinIn size={15} />
                </a>
                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-full border border-white/35 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-colors"
                >
                  <FaYoutube size={16} />
                </a>
                <a
                  href="https://x.com/Somnath4_2_0"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="w-9 h-9 rounded-full border border-white/35 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-colors"
                >
                  <FaXTwitter size={15} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 space-y-3.5">
              <h3 className="flex items-center gap-2 text-base font-bold text-white">
                <span className="w-6 h-6 rounded-md bg-white/15 flex items-center justify-center">
                  <HiSquares2X2 size={14} />
                </span>
                <span>Quick Links</span>
              </h3>
              <ul className="space-y-2.5 text-sm text-blue-100/90">
                {QUICK_LINKS.map((item) => (
                  <li key={item.label}>
                    <NavLink
                      to={item.to}
                      className="inline-flex items-center gap-2 hover:text-white hover:translate-x-0.5 transition-all"
                    >
                      <HiChevronRight size={13} className="text-blue-300" />
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div className="lg:col-span-3 space-y-3.5">
              <h3 className="flex items-center gap-2 text-base font-bold text-white">
                <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center">
                  <HiInformationCircle size={15} />
                </span>
                <span>Support</span>
              </h3>
              <ul className="space-y-2.5 text-sm text-blue-100/90">
                {SUPPORT_LINKS.map((item) => (
                  <li key={item.label}>
                    <NavLink
                      to={item.to}
                      className="inline-flex items-center gap-2 hover:text-white hover:translate-x-0.5 transition-all"
                    >
                      <HiChevronRight size={13} className="text-blue-300" />
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Get in Touch & Newsletter */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="flex items-center gap-2 text-base font-bold text-white">
                <span className="w-6 h-6 rounded-md bg-white/15 flex items-center justify-center">
                  <HiEnvelope size={14} />
                </span>
                <span>Get in Touch</span>
              </h3>

              <div className="space-y-2.5 text-sm text-blue-100/95">
                <a
                  href="mailto:support@mentorhub.com"
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <HiEnvelope size={16} className="text-blue-200 shrink-0" />
                  <span>somnath.bhunia303@gmail.com</span>
                </a>
                <div className="flex items-center gap-2.5">
                  <HiMapPin size={16} className="text-blue-200 shrink-0" />
                  <span>Kolkata, India</span>
                </div>
              </div>

              <form
                onSubmit={handleSubscribe}
                className="flex items-center rounded-full bg-[#0A2563]/90 border border-white/25 pl-4 pr-1.5 py-1 focus-within:border-blue-300 transition-colors"
              >
                <HiEnvelope size={16} className="text-blue-200 mr-2.5 shrink-0" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Subscribe to our newsletter"
                  aria-label="Subscribe to our newsletter"
                  className="w-full min-w-0 bg-transparent text-xs sm:text-sm text-white placeholder:text-blue-100/80 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="w-8 h-8 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] flex items-center justify-center text-white shrink-0 transition-colors"
                >
                  <HiPaperAirplane size={14} className="-rotate-45" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-white/15 bg-[#001445]/80 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-blue-100/90">
            <p>© {new Date().getFullYear()} MentorHub. All rights reserved.</p>

            <div className="flex items-center gap-4 sm:pr-20">
              <span className="hidden sm:inline-block w-px h-4 bg-white/30" />
              <span className="inline-flex items-center gap-1.5">
                <span>Built with</span>
                <HiHeart size={14} className="text-sky-300" />
                <span>for a better learning community</span>
              </span>
            </div>
          </div>

          {/* Right Accent Stripes */}
          <div
            aria-hidden="true"
            className="hidden sm:flex items-stretch gap-1.5 h-full absolute right-0 top-0 pointer-events-none"
          >
            <span className="w-3 bg-[#1D4ED8]/70 -skew-x-12" />
            <span className="w-5 bg-[#2563EB] -skew-x-12" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;