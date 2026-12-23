// Purpose: Renders the React Mentor Details page.
// Flow: Loads state or API data, handles interactions, renders JSX, and exports the page.

import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import mentorAPI from "../apiManger/mentor";
import { Spin } from "antd";
import {
  AiFillFacebook,
  AiFillGithub,
  AiFillInstagram,
  AiFillLinkedin,
  AiFillTwitterCircle,
} from "react-icons/ai";
import { FaUniversity } from "react-icons/fa";
import ServiceCardUserSide from "../components/ServiceCardUserSide";
import Layout from "../components/Layout";
import { BiErrorAlt } from "react-icons/bi";
import { HiArrowLeft, HiSparkles } from "react-icons/hi2";

const MentorDetails = () => {
  const { username } = useParams();
  const navigate = useNavigate();
  const [mentor, setMentor] = useState(null);
  const [services, setServices] = useState([]);
  const [mentorLoading, setMentorLoading] = useState(true);
  const [servicesLoading, setServicesLoading] = useState(true);

  useEffect(() => {
    const fetchMentorDetails = async () => {
      try {
        setMentorLoading(true);
        setServicesLoading(true);
        const response = await mentorAPI.getMentorByUsername(username);
        setMentor(response?.data?.mentor || null);
        setServices(response?.data?.services || []);
      } catch (error) {
        console.error("Error fetching mentor details:", error);
        setMentor(null);
        setServices([]);
      } finally {
        setMentorLoading(false);
        setServicesLoading(false);
      }
    };

    if (username) {
      fetchMentorDetails();
    }
  }, [username]);

  const social = mentor?.profile?.social || mentor?.social || {};

  const socialLinks = [
    {
      key: "linkedin",
      href: social.linkedin,
      icon: AiFillLinkedin,
      hoverCls: "hover:bg-blue-50 hover:text-[#0A66C2]",
    },
    {
      key: "github",
      href: social.github,
      icon: AiFillGithub,
      hoverCls: "hover:bg-slate-100 hover:text-slate-950",
    },
    {
      key: "twitter",
      href: social.twitter,
      icon: AiFillTwitterCircle,
      hoverCls: "hover:bg-sky-50 hover:text-sky-500",
    },
    {
      key: "facebook",
      href: social.facebook,
      icon: AiFillFacebook,
      hoverCls: "hover:bg-blue-50 hover:text-[#1D4ED8]",
    },
    {
      key: "instagram",
      href: social.instagram,
      icon: AiFillInstagram,
      hoverCls: "hover:bg-pink-50 hover:text-pink-600",
    },
  ].filter((item) => Boolean(item.href));

  return (
    <Layout>
      <div className="max-w-7xl py-6 mx-auto space-y-6">
        <div>
          <button
            type="button"
            onClick={() => navigate("/mentors")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#1D4ED8] transition-colors"
          >
            <HiArrowLeft size={16} />
            <span>Back to Mentors</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Mentor Profile Card */}
          <aside className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-8 shadow-sm space-y-6 lg:sticky lg:top-24">
            {mentorLoading ? (
              <div className="flex items-center justify-center py-20">
                <Spin size="large" />
              </div>
            ) : mentor ? (
              <>
                <div className="text-center space-y-4">
                  <div className="relative inline-block">
                    <img
                      src={
                        mentor?.photoUrl ||
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          mentor?.name || "Mentor"
                        )}&background=1D4ED8&color=fff&bold=true`
                      }
                      alt={`${mentor?.name || "Mentor"}'s avatar`}
                      className="w-32 h-32 mx-auto object-cover rounded-full border-4 border-blue-50 shadow-sm"
                    />
                    <span
                      title="Verified Mentor"
                      className="absolute bottom-1 right-1 p-1.5 bg-[#1D4ED8] text-white rounded-full shadow"
                    >
                      <HiSparkles size={14} />
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h1 className="text-2xl font-extrabold text-slate-950 tracking-tight">
                      {mentor?.name || "Verified Mentor"}
                    </h1>
                    <p className="text-sm font-semibold text-[#1D4ED8]">
                      {mentor?.profile?.title || "Industry Specialist"}
                    </p>
                    {mentor?.profile?.college && (
                      <p className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500 pt-0.5">
                        <FaUniversity className="text-slate-400 shrink-0" />
                        <span>{mentor.profile.college}</span>
                      </p>
                    )}
                  </div>
                </div>

                {mentor?.profile?.tags && mentor.profile.tags.length > 0 && (
                  <div className="flex flex-wrap justify-center gap-1.5 pt-2">
                    {mentor.profile.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200/70 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-4 border-t border-slate-100">
                  <p className="text-sm text-slate-600 leading-relaxed text-center">
                    {mentor?.profile?.bio || "No biography provided yet."}
                  </p>
                </div>

                {socialLinks.length > 0 && (
                  <div className="pt-4 border-t border-slate-100 space-y-3">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 text-center">
                      Connect with me
                    </h2>
                    <div className="flex justify-center items-center gap-3 text-slate-600">
                      {socialLinks.map(({ key, href, icon: Icon, hoverCls }) => (
                        <a
                          key={key}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={key}
                          className={`p-2.5 bg-slate-50 border border-slate-200/70 rounded-xl transition-colors ${hoverCls}`}
                        >
                          <Icon className="text-xl" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12 space-y-3 text-slate-500">
                <p className="font-semibold text-slate-800">
                  Mentor profile not found.
                </p>
                <button
                  type="button"
                  onClick={() => navigate("/mentors")}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-xl transition-colors"
                >
                  Browse All Mentors
                </button>
              </div>
            )}
          </aside>

          {/* Right Column: Services & Booking */}
          <section className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/90 p-4 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col items-start justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
                  Book a Session
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  Select a 1-on-1 slot to check live dates and times.
                </p>
              </div>
              <span className="text-xs font-semibold px-3 py-1 bg-blue-50 text-[#1D4ED8] border border-blue-100 rounded-full shrink-0">
                {services.length} Available
              </span>
            </div>

            {servicesLoading ? (
              <div className="flex items-center justify-center py-16">
                <Spin size="large" />
              </div>
            ) : services && services.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {services.map((service) => (
                  <ServiceCardUserSide
                    username={mentor?.username}
                    service={service}
                    key={service?._id}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-slate-600 bg-slate-50/70 border border-slate-200/80 rounded-2xl space-y-3">
                <BiErrorAlt className="w-14 h-14 text-[#1D4ED8]" />
                <h3 className="text-lg font-bold text-slate-900">
                  No Services Available
                </h3>
                <p className="text-sm text-slate-500 max-w-sm text-center">
                  This mentor hasn&apos;t published any active booking services
                  right now. Check back later or explore another mentor.
                </p>
                <div className="flex items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-xl transition-colors"
                    onClick={() => window.location.reload()}
                  >
                    Refresh Page
                  </button>
                  <button
                    type="button"
                    className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-xl transition-colors"
                    onClick={() => navigate("/mentors")}
                  >
                    All Mentors
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default MentorDetails;