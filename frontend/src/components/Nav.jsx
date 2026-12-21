// Purpose: Renders the reusable React Nav interface.
// Flow: Receives props or store state, handles interactions, renders JSX, and exports the component.

import { NavLink, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { FaUser } from "react-icons/fa";
import { Dropdown, Menu } from "antd";
import {
  AiOutlineDashboard,
  AiOutlineMenu,
  AiOutlineClose,
} from "react-icons/ai";
import { FiLogOut, FiChevronDown, FiSearch } from "react-icons/fi";
import { HiGift } from "react-icons/hi2";

import logo from "../assets/logo-no-background.png";
import useUserStore from "../store/user";
import { removeToken } from "../helper";

const NAV_DROPDOWNS = {
  freeSessions: [
    { label: "Browse All Mentors", to: "/all-mentors" },
    { label: "Career Guidance", to: "/all-mentors?category=career" },
    { label: "Resume & Portfolio Review", to: "/all-mentors?category=resume" },
    { label: "Mock Interviews", to: "/all-mentors?category=interview" },
  ],
  mentorshipSessions: [
    { label: "1:1 Live Mentorship", to: "/all-mentors" },
    { label: "DSA & Coding Prep", to: "/all-mentors?category=dsa" },
    { label: "Full-Stack & Backend", to: "/all-mentors?category=development" },
    { label: "Data Science & AI/ML", to: "/all-mentors?category=ai" },
  ],
  mentorPrograms: [
    { label: "Apply as a Mentor", to: "/signup/mentor" },
    { label: "Join as a Student", to: "/signup/student" },
    { label: "Mentor Dashboard", to: "/dashboard/profile" },
  ],
};

export const Nav = () => {
  const navigate = useNavigate();
  const { user, setUser } = useUserStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const navRef = useRef(null);

  // Close open dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setMobileOpen(false);
    if (trimmed) {
      navigate(`/all-mentors?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/all-mentors");
    }
  };

  const onLogoutClick = () => {
    removeToken();
    setUser(null);
    navigate("/");
  };

  const closeMobile = () => setMobileOpen(false);

  const userMenu = (
    <div className="bg-[#1f1f23] border border-zinc-700/80 rounded-xl shadow-2xl p-1.5 w-48 text-zinc-200">
      <Menu className="!bg-transparent !border-none">
        <Menu.Item
          key="dashboard"
          icon={<AiOutlineDashboard className="text-[#E06D53] text-lg" />}
          className="hover:!bg-white/10 !rounded-lg transition-all"
        >
          <NavLink
            className="text-sm font-medium text-zinc-200 hover:text-white"
            to={user?.role === "admin" ? "/dashboard/admin" : "/dashboard/profile"}
          >
            Dashboard
          </NavLink>
        </Menu.Item>
        <Menu.Divider className="!border-zinc-700/60 !my-1" />
        <Menu.Item
          key="logout"
          icon={<FiLogOut className="text-rose-400 text-lg" />}
          className="hover:!bg-rose-500/10 !rounded-lg transition-all"
        >
          <button
            onClick={onLogoutClick}
            className="w-full text-sm font-medium text-left text-rose-400 hover:text-rose-300"
          >
            Logout
          </button>
        </Menu.Item>
      </Menu>
    </div>
  );

  const toggleDropdown = (key) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 w-full bg-[#18181B] border-b border-zinc-800/90 text-white transition-all"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Left: Existing Website Logo + Primary Navigation */}
        <div className="flex items-center gap-4 xl:gap-6">
          <NavLink to="/" className="inline-flex items-center shrink-0 group">
            <img
              className="h-8 sm:h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
              src={logo}
              alt="MentorHub"
            />
          </NavLink>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-[13.5px] font-medium text-zinc-200">
            {/* Dropdown 1: Free Guidance */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown("free")}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:text-white hover:bg-zinc-800/60 transition-colors whitespace-nowrap"
              >
                <span>Free Guidance</span>
                <FiChevronDown
                  size={15}
                  className={`text-zinc-400 transition-transform duration-200 ${
                    openDropdown === "free" ? "rotate-180 text-white" : ""
                  }`}
                />
              </button>

              {openDropdown === "free" && (
                <div className="absolute left-0 mt-2 w-56 rounded-xl bg-[#222226] border border-zinc-700/80 shadow-2xl py-2 z-50">
                  {NAV_DROPDOWNS.freeSessions.map((item) => (
                    <NavLink
                      key={item.label}
                      to={item.to}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-2.5 text-sm text-zinc-200 hover:bg-zinc-700/60 hover:text-white transition-colors"
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            {/* Dropdown 2: Highlighted Pill ("1:1 Mentorship") */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown("sessions")}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#3A3A3D] hover:bg-[#46464A] text-white font-semibold transition-colors whitespace-nowrap"
              >
                <span>1:1 Mentorship</span>
                <FiChevronDown
                  size={15}
                  className={`text-zinc-300 transition-transform duration-200 ${
                    openDropdown === "sessions" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openDropdown === "sessions" && (
                <div className="absolute left-0 mt-2 w-56 rounded-xl bg-[#222226] border border-zinc-700/80 shadow-2xl py-2 z-50">
                  {NAV_DROPDOWNS.mentorshipSessions.map((item) => (
                    <NavLink
                      key={item.label}
                      to={item.to}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-2.5 text-sm text-zinc-200 hover:bg-zinc-700/60 hover:text-white transition-colors"
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            {/* Dropdown 3: For Mentors */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown("mentors")}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:text-white hover:bg-zinc-800/60 transition-colors whitespace-nowrap"
              >
                <span>For Mentors</span>
                <FiChevronDown
                  size={15}
                  className={`text-zinc-400 transition-transform duration-200 ${
                    openDropdown === "mentors" ? "rotate-180 text-white" : ""
                  }`}
                />
              </button>

              {openDropdown === "mentors" && (
                <div className="absolute left-0 mt-2 w-52 rounded-xl bg-[#222226] border border-zinc-700/80 shadow-2xl py-2 z-50">
                  {NAV_DROPDOWNS.mentorPrograms.map((item) => (
                    <NavLink
                      key={item.label}
                      to={item.to}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-2.5 text-sm text-zinc-200 hover:bg-zinc-700/60 hover:text-white transition-colors"
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            {/* Direct Link: Top Mentors */}
            <NavLink
              to="/mentors"
              className="px-3 py-2 rounded-lg hover:text-white hover:bg-zinc-800/60 transition-colors whitespace-nowrap"
            >
              Top Mentors
            </NavLink>

            {/* Gift Icon + Refer & Earn */}
            <NavLink
              to="/refer-earn"
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-zinc-800/60 text-zinc-100 hover:text-white transition-colors whitespace-nowrap"
            >
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-pink-500/15 text-pink-500">
                <HiGift size={17} />
              </span>
              <span>Refer &amp; Earn</span>
            </NavLink>
          </nav>
        </div>

        {/* Right: Search Bar + Coral-Bordered Login Button (or User Avatar) */}
        <div className="hidden lg:flex items-center gap-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <FiSearch
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search mentors or skills"
              className="w-48 xl:w-64 h-10 pl-10 pr-3 rounded-lg bg-[#1F1F23] border border-zinc-600/80 focus:border-zinc-400 text-sm text-white placeholder:text-zinc-400 focus:outline-none transition-colors"
            />
          </form>

          {!user ? (
            <button
              onClick={() => navigate("/signin")}
              className="h-10 px-6 rounded-lg border border-[#E06D53] text-[#E06D53] hover:bg-[#E06D53] hover:text-white font-semibold text-sm transition-all duration-200 whitespace-nowrap"
            >
              Login
            </button>
          ) : (
            <Dropdown overlay={userMenu} trigger={["click", "hover"]} placement="bottomRight">
              <button
                type="button"
                className="flex items-center gap-2 h-10 px-3 rounded-lg bg-[#252529] border border-zinc-700 hover:border-[#E06D53] text-zinc-100 transition-all"
              >
                {user.photoUrl ? (
                  <img
                    src={user.photoUrl}
                    alt={user.name}
                    className="w-7 h-7 rounded-full object-cover"
                  />
                ) : (
                  <span className="w-7 h-7 rounded-full bg-[#E06D53]/20 text-[#E06D53] flex items-center justify-center">
                    <FaUser size={12} />
                  </span>
                )}
                <span className="text-sm font-medium max-w-[100px] truncate">
                  {user.name?.split(" ")[0] || "Account"}
                </span>
                <FiChevronDown size={14} className="text-zinc-400" />
              </button>
            </Dropdown>
          )}
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center lg:hidden">
          <button
            aria-label="Toggle navigation"
            className="p-2 text-zinc-300 hover:text-white rounded-lg bg-zinc-800/80 border border-zinc-700 transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <AiOutlineClose size={20} /> : <AiOutlineMenu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden px-4 pb-5 pt-3 bg-[#18181B] border-t border-zinc-800 space-y-4">
          {/* Mobile Search */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <FiSearch
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search mentors or skills"
              className="w-full h-10 pl-10 pr-3 rounded-lg bg-[#1F1F23] border border-zinc-600/80 text-sm text-white placeholder:text-zinc-400 focus:outline-none"
            />
          </form>

          {/* Mobile Links */}
          <div className="flex flex-col space-y-1 text-sm font-medium text-zinc-200">
            <NavLink
              to="/all-mentors"
              onClick={closeMobile}
              className="px-3 py-2.5 rounded-lg bg-[#3A3A3D] text-white font-semibold"
            >
              1:1 Mentorship
            </NavLink>
            <NavLink
              to="/all-mentors"
              onClick={closeMobile}
              className="px-3 py-2.5 rounded-lg hover:bg-zinc-800"
            >
              Free Guidance
            </NavLink>
            <NavLink
              to="/signup/mentor"
              onClick={closeMobile}
              className="px-3 py-2.5 rounded-lg hover:bg-zinc-800"
            >
              For Mentors
            </NavLink>
            <NavLink
              to="/refer-earn"
              onClick={closeMobile}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg hover:bg-zinc-800"
            >
              <HiGift className="text-pink-500" size={17} />
              <span>Refer &amp; Earn</span>
            </NavLink>
          </div>

          {/* Mobile Auth Actions */}
          <div className="pt-2 border-t border-zinc-800">
            {!user ? (
              <button
                onClick={() => {
                  closeMobile();
                  navigate("/signin");
                }}
                className="w-full h-10 rounded-lg border border-[#E06D53] text-[#E06D53] hover:bg-[#E06D53] hover:text-white font-semibold text-sm transition-colors"
              >
                Login
              </button>
            ) : (
              <div className="flex flex-col gap-1.5">
                <NavLink
                  to={user?.role === "admin" ? "/dashboard/admin" : "/dashboard/profile"}
                  onClick={closeMobile}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-200 hover:bg-zinc-800"
                >
                  <AiOutlineDashboard className="text-[#E06D53] text-lg" />
                  Dashboard
                </NavLink>
                <button
                  onClick={() => {
                    closeMobile();
                    onLogoutClick();
                  }}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left text-sm font-medium text-rose-400 hover:bg-rose-500/10"
                >
                  <FiLogOut className="text-rose-400 text-lg" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};