// Purpose: Renders the reusable React Nav interface.
// Flow: Receives props or store state, handles interactions, renders JSX, and exports the component.

import { NavLink, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { FaUser, FaHome } from "react-icons/fa";
import { Dropdown, Menu } from "antd";
import {
  AiOutlineDashboard,
  AiOutlineMenu,
  AiOutlineClose,
  AiOutlineBell,
} from "react-icons/ai";
import { FiLogOut, FiChevronDown, FiSearch } from "react-icons/fi";
import { HiGift } from "react-icons/hi2";

import logo from "../assets/logo-no-background.png";
import useUserStore from "../store/user";
import { removeToken } from "../helper";

const NAV_DROPDOWNS = {
  freeSessions: [
    { label: "Browse All Mentors", to: "/mentors" },
    { label: "Career Guidance", to: "/mentors?category=career" },
    { label: "Resume & Portfolio Review", to: "/mentors?category=resume" },
    { label: "Mock Interviews", to: "/mentors?category=interview" },
  ],
  mentorshipSessions: [
    { label: "1:1 Live Mentorship", to: "/mentors" },
    { label: "DSA & Coding Prep", to: "/mentors?category=dsa" },
    { label: "Full-Stack & Backend", to: "/mentors?category=development" },
    { label: "Data Science & AI/ML", to: "/mentors?category=ai" },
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
  const [avatarLoadFailed, setAvatarLoadFailed] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    setAvatarLoadFailed(false);
  }, [user?.photoUrl]);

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
      navigate(`/mentors?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/mentors");
    }
  };

  const onLogoutClick = () => {
    removeToken();
    setUser(null);
    navigate("/");
  };

  const closeMobile = () => setMobileOpen(false);

  const userMenu = (
    <div className="bg-white border border-slate-200 rounded-xl shadow-xl p-1.5 w-48 text-slate-700">
      <Menu className="!bg-transparent !border-none">
        <Menu.Item
          key="dashboard"
          icon={<AiOutlineDashboard className="text-[#1D4ED8] text-lg" />}
          className="hover:!bg-blue-50 !rounded-lg transition-all"
        >
          <NavLink
            className="text-sm font-medium text-slate-700 hover:text-[#1D4ED8]"
            to={user?.role === "admin" ? "/dashboard/admin" : "/dashboard/profile"}
          >
            Dashboard
          </NavLink>
        </Menu.Item>
        <Menu.Divider className="!border-slate-100 !my-1" />
        <Menu.Item
          key="logout"
          icon={<FiLogOut className="text-rose-500 text-lg" />}
          className="hover:!bg-rose-50 !rounded-lg transition-all"
        >
          <button
            onClick={onLogoutClick}
            className="w-full text-sm font-medium text-left text-rose-600 hover:text-rose-700"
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
      className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 text-slate-800 transition-all"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 flex-nowrap min-w-0">
        {/* Left: Logo + Primary Navigation */}
        <div className="flex items-center gap-2.5 xl:gap-4 min-w-0 flex-1">
          <NavLink to="/" className="inline-flex items-center shrink-0 group">
            <img
              className="h-8 sm:h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
              src={logo}
              alt="MentorHub"
            />
          </NavLink>

          <nav className="hidden xl:flex items-center gap-1 text-[13px] font-semibold text-slate-700 min-w-0">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? "bg-blue-50 text-[#1D4ED8]"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                }`
              }
            >
              <FaHome className="text-xs" />
              <span>Home</span>
            </NavLink>

            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => toggleDropdown("free")}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg hover:text-slate-950 hover:bg-slate-100 transition-colors whitespace-nowrap"
              >
                <span>Free Guidance</span>
                <FiChevronDown
                  size={14}
                  className={`text-slate-400 transition-transform duration-200 ${
                    openDropdown === "free" ? "rotate-180 text-[#1D4ED8]" : ""
                  }`}
                />
              </button>

              {openDropdown === "free" && (
                <div className="absolute left-0 mt-2 w-56 rounded-xl bg-white border border-slate-200 shadow-xl py-1.5 z-50">
                  {NAV_DROPDOWNS.freeSessions.map((item) => (
                    <NavLink
                      key={item.label}
                      to={item.to}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-[#1D4ED8] transition-colors"
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => toggleDropdown("sessions")}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50/80 hover:bg-blue-100/80 text-[#1D4ED8] font-semibold transition-colors whitespace-nowrap"
              >
                <span>1:1 Mentorship</span>
                <FiChevronDown
                  size={14}
                  className={`text-[#1D4ED8] transition-transform duration-200 ${
                    openDropdown === "sessions" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openDropdown === "sessions" && (
                <div className="absolute left-0 mt-2 w-56 rounded-xl bg-white border border-slate-200 shadow-xl py-1.5 z-50">
                  {NAV_DROPDOWNS.mentorshipSessions.map((item) => (
                    <NavLink
                      key={item.label}
                      to={item.to}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-[#1D4ED8] transition-colors"
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => toggleDropdown("mentors")}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg hover:text-slate-950 hover:bg-slate-100 transition-colors whitespace-nowrap"
              >
                <span>For Mentors</span>
                <FiChevronDown
                  size={14}
                  className={`text-slate-400 transition-transform duration-200 ${
                    openDropdown === "mentors" ? "rotate-180 text-[#1D4ED8]" : ""
                  }`}
                />
              </button>

              {openDropdown === "mentors" && (
                <div className="absolute left-0 mt-2 w-52 rounded-xl bg-white border border-slate-200 shadow-xl py-1.5 z-50">
                  {NAV_DROPDOWNS.mentorPrograms.map((item) => (
                    <NavLink
                      key={item.label}
                      to={item.to}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-[#1D4ED8] transition-colors"
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/mentors"
              className="hidden 2xl:inline-flex px-3 py-1.5 rounded-lg hover:text-slate-950 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              Top Mentors
            </NavLink>

            <NavLink
              to="/refer-earn"
              aria-label="Refer & Earn"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-slate-100 text-slate-700 hover:text-slate-950 transition-colors whitespace-nowrap shrink-0"
            >
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-blue-50 text-[#1D4ED8]">
                <HiGift size={15} />
              </span>
              <span className="hidden 2xl:inline">Refer &amp; Earn</span>
            </NavLink>
          </nav>
        </div>

        {/* Right: Search + Bell + Login/Account */}
        <div className="hidden xl:flex items-center gap-2 shrink-0">
          <form onSubmit={handleSearchSubmit} className="relative shrink-0">
            <FiSearch
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search mentors..."
              className={`${
                user ? "w-40 2xl:w-52" : "w-48 2xl:w-60"
              } h-9 pl-9 pr-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-[#1D4ED8] focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none transition-all`}
            />
          </form>

          <button
            type="button"
            aria-label="Notifications"
            onClick={() => navigate("/dashboard/bookings")}
            className="w-9 h-9 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-600 transition-colors shrink-0"
          >
            <AiOutlineBell size={18} />
          </button>

          {!user ? (
            <button
              onClick={() => navigate("/signin")}
              className="h-9 px-5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm shadow-sm transition-colors whitespace-nowrap shrink-0"
            >
              Login
            </button>
          ) : (
            <Dropdown overlay={userMenu} trigger={["click", "hover"]} placement="bottomRight">
              <button
                type="button"
                className="flex items-center gap-2 h-9 px-3 rounded-lg bg-slate-50 border border-slate-200 hover:border-[#1D4ED8] text-slate-800 transition-all shrink-0"
              >
                {user.photoUrl && !avatarLoadFailed ? (
                  <img
                    src={user.photoUrl}
                    alt={user.name}
                    className="w-6 h-6 rounded-full object-cover shrink-0"
                    referrerPolicy="no-referrer"
                    onError={() => {
                      setAvatarLoadFailed(true);
                      console.warn("Unable to load the profile photo.");
                    }}
                  />
                ) : (
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-[#1D4ED8] flex items-center justify-center shrink-0">
                    <FaUser size={11} />
                  </span>
                )}
                <span className="text-sm font-medium max-w-[92px] truncate">
                  {user.name?.split(" ")[0] || "Account"}
                </span>
                <FiChevronDown size={13} className="text-slate-400 shrink-0" />
              </button>
            </Dropdown>
          )}
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center xl:hidden shrink-0">
          <button
            aria-label="Toggle navigation"
            className="p-2 text-slate-700 hover:text-slate-950 rounded-lg bg-slate-100 border border-slate-200 transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <AiOutlineClose size={20} /> : <AiOutlineMenu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden px-4 pb-5 pt-3 bg-white border-t border-slate-200 space-y-4">
          <form onSubmit={handleSearchSubmit} className="relative">
            <FiSearch
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search mentors..."
              className="w-full h-10 pl-9 pr-3 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
          </form>

          <div className="flex flex-col space-y-1 text-sm font-medium text-slate-700">
            <NavLink
              to="/mentors"
              onClick={closeMobile}
              className="px-3 py-2.5 rounded-lg bg-blue-50 text-[#1D4ED8] font-semibold"
            >
              1:1 Mentorship
            </NavLink>
            <NavLink
              to="/mentors"
              onClick={closeMobile}
              className="px-3 py-2.5 rounded-lg hover:bg-slate-100"
            >
              Free Guidance
            </NavLink>
            <NavLink
              to="/signup/mentor"
              onClick={closeMobile}
              className="px-3 py-2.5 rounded-lg hover:bg-slate-100"
            >
              For Mentors
            </NavLink>
            <NavLink
              to="/refer-earn"
              onClick={closeMobile}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg hover:bg-slate-100"
            >
              <HiGift className="text-[#1D4ED8]" size={17} />
              <span>Refer &amp; Earn</span>
            </NavLink>
          </div>

          <div className="pt-2 border-t border-slate-100">
            {!user ? (
              <button
                onClick={() => {
                  closeMobile();
                  navigate("/signin");
                }}
                className="w-full h-10 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm transition-colors"
              >
                Login
              </button>
            ) : (
              <div className="flex flex-col gap-1.5">
                <NavLink
                  to={user?.role === "admin" ? "/dashboard/admin" : "/dashboard/profile"}
                  onClick={closeMobile}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  <AiOutlineDashboard className="text-[#1D4ED8] text-lg" />
                  Dashboard
                </NavLink>
                <button
                  onClick={() => {
                    closeMobile();
                    onLogoutClick();
                  }}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left text-sm font-medium text-rose-600 hover:bg-rose-50"
                >
                  <FiLogOut className="text-rose-500 text-lg" />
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
