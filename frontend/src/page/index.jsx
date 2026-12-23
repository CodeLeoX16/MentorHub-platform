// Purpose: Renders the React Index page.
// Flow: Loads state or API data, handles interactions, renders JSX, and exports the page.

import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import heroBanner from "../assets/hero-banner.png";
import heroBanner2 from "../assets/hero-banner2.png";
import processBanner from "../assets/process-mentor.png";
import aboutBanner from "../assets/about-mentorhub.png";
import TopMentors from "../components/TopMentors";
import { Nav } from "../components/Nav";
import Footer from "../components/Footer";
import {
  HiArrowRight,
  HiAcademicCap,
  HiBriefcase,
  HiLightBulb,
  HiChartBar,
  HiUserPlus,
  HiUsers,
  HiStar,
  HiBolt,
  HiVideoCamera,
  HiDocumentText,
  HiShieldCheck,
  HiChevronRight,
} from "react-icons/hi2";

const HERO_BANNERS = [
  {
    src: heroBanner,
    alt: "Mentor guiding a student at a desk with a laptop",
    position: "object-[72%_center] lg:object-right",
  },
  {
    src: heroBanner2,
    alt: "Collaborative 1-on-1 engineering mentorship session",
    position: "object-[72%_center] lg:object-right",
  },
];

// Clone first slide at the end so wrap-around stays strictly right-to-left
const TRACK_BANNERS = [...HERO_BANNERS, HERO_BANNERS[0]];

const Home = () => {
  const [isOpen, setIsOpen] = useState({});
  const [slideIndex, setSlideIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setSlideIndex((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleTrackTransitionEnd = () => {
    if (slideIndex >= HERO_BANNERS.length) {
      setIsAnimating(false);
      setSlideIndex(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsAnimating(true);
        });
      });
    }
  };

  const handleNextBanner = () => {
    setIsAnimating(true);
    setSlideIndex((prev) => prev + 1);
  };

  const handleSelectBanner = (targetIdx) => {
    const currentReal = slideIndex % HERO_BANNERS.length;
    if (targetIdx === currentReal) return;

    setIsAnimating(true);
    if (targetIdx > currentReal) {
      setSlideIndex(targetIdx);
    } else {
      // Advance forward through the clone to keep motion strictly right-to-left
      setSlideIndex(HERO_BANNERS.length + targetIdx);
    }
  };

  const activeDot = slideIndex % HERO_BANNERS.length;

  const toggleFAQ = (index) => {
    setIsOpen((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const pillars = [
    {
      title: "1:1 Guidance",
      desc: "Get one-on-one sessions with verified mentors.",
      icon: HiVideoCamera,
      iconBg: "bg-blue-50 text-[#1D4ED8]",
    },
    {
      title: "Mock Interviews",
      desc: "Practice with real industry professionals.",
      icon: HiBriefcase,
      iconBg: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Resume Reviews",
      desc: "Improve your resume with expert feedback.",
      icon: HiDocumentText,
      iconBg: "bg-purple-50 text-purple-600",
    },
    {
      title: "Technical Coaching",
      desc: "Strengthen your skills with targeted learning.",
      icon: HiChartBar,
      iconBg: "bg-amber-50 text-amber-600",
    },
    {
      title: "Verified Mentors",
      desc: "Learn from trusted industry experts.",
      icon: HiShieldCheck,
      iconBg: "bg-emerald-50 text-emerald-600",
    },
  ];

  const features = [
    { title: "Expert Mentorship", desc: "Get one-on-one guidance from seasoned industry professionals." },
    { title: "Tailored Learning Paths", desc: "Choose mentors that align with your personalized career milestones." },
    { title: "Flexible Scheduling", desc: "Book sessions around your calendar so learning fits your lifestyle seamlessly." },
    { title: "Goal-Oriented Sessions", desc: "Every meeting is engineered for tangible outcomes and actionable feedback." },
    { title: "Mentor Reviews & Ratings", desc: "Browse verified student feedback to find the best pedagogical match." },
    { title: "Seamless Onboarding", desc: "Create your profile, match with mentors, and start your first call in minutes." },
  ];

  const steps = [
    { title: "Create Profile", body: "Set up your learning interests, domain focus, and schedule availability." },
    { title: "Browse Mentors", body: "Filter by industry experience, domain skills, and verified reviews." },
    { title: "Select Your Mentor", body: "Review candidate profiles, background history, and past mentee reviews." },
    { title: "Book a Session", body: "Pick available slots seamlessly integrated into your local timezone." },
    { title: "Live 1-on-1 Learning", body: "Connect via direct video calls and resolve technical hurdles together." },
    { title: "Track Progress", body: "Celebrate career milestones and unlock your personalized roadmap." },
  ];

  const categories = [
    { title: "Career Growth Mentors", icon: HiBriefcase, desc: "Promotions, leadership, and interview prep" },
    { title: "Skill Development Mentors", icon: HiAcademicCap, desc: "Master system design, React, and backend architectures" },
    { title: "Entrepreneurship Mentors", icon: HiLightBulb, desc: "Scale startups, MVPs, and venture fundraising" },
    { title: "Freelancing & Gig Economy", icon: HiChartBar, desc: "Build client pipelines and price your contracts" },
    { title: "Industry-Specific Mentors", icon: HiBriefcase, desc: "Fintech, SaaS, Healthcare, and Web3 engineering" },
    { title: "Education & Research Mentors", icon: HiAcademicCap, desc: "Academic pathways, papers, and higher studies" },
  ];

  const plans = [
    {
      name: "Starter",
      badge: "Self-Paced",
      price: "₹499",
      period: "/month",
      features: [
        "2 sessions / month",
        "Standard email support",
        "Access to peer community channels",
      ],
    },
    {
      name: "Pro",
      badge: "Most Popular",
      price: "₹999",
      period: "/month",
      highlight: true,
      features: [
        "6 sessions / month",
        "Priority booking & support",
        "Direct session recordings access",
        "Code & resume reviews",
      ],
    },
    {
      name: "Elite",
      badge: "Accelerated",
      price: "₹1,999",
      period: "/month",
      features: [
        "12 sessions / month",
        "1:1 dedicated onboarding",
        "Custom career roadmap design",
        "Direct mentor messaging",
      ],
    },
  ];


  const faqs = [
    {
      q: "How do I book a mentor?",
      a: "Create your account, explore the curated mentor directory, pick a mentor whose expertise matches your goals, and select a convenient time slot directly on their schedule.",
    },
    {
      q: "Can I change my mentor later?",
      a: "Yes. Mentorship is completely flexible—you can schedule sessions with different mentors across distinct skills without losing your session history or notes.",
    },
    {
      q: "What if I need to reschedule?",
      a: "You can easily reschedule any upcoming call directly from your student dashboard up to 12 hours before the scheduled time slot.",
    },
    {
      q: "Do you support corporate plans?",
      a: "Yes! We offer enterprise and team onboarding packages designed for engineering bootcamps, universities, and company development tracks.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 antialiased selection:bg-[#1D4ED8] selection:text-white">
      <Nav />

{/* Full-Bleed Hero Banner Section (Right -> Left only, every 3s) */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white min-h-[460px] lg:min-h-[540px] flex items-center">
        {/* Sliding Track */}
        <div
          onTransitionEnd={handleTrackTransitionEnd}
          className={`absolute inset-0 flex w-full h-full will-change-transform pointer-events-none ${
            isAnimating ? "transition-transform duration-700 ease-in-out" : "transition-none"
          }`}
          style={{ transform: `translateX(-${slideIndex * 100}%)` }}
        >
          {TRACK_BANNERS.map((banner, idx) => (
            <div key={idx} className="relative w-full h-full shrink-0">
              <img
                src={banner.src}
                alt={banner.alt}
                className={`h-full w-full object-cover ${banner.position} select-none`}
              />
            </div>
          ))}
        </div>

        {/* Left-only fade so the right side stays crisp */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[78%] sm:w-[58%] lg:w-[52%] bg-gradient-to-r from-white via-white/95 to-transparent pointer-events-none"
        />

        {/* Foreground content */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-blue-100 shadow-sm text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Trusted by 10,000+ Students
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-slate-950 leading-[1.1]">
              Accelerate your growth with{" "}
              <span className="text-[#1D4ED8] underline decoration-blue-200 underline-offset-8">
                MentorHub
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Connect directly with experienced engineers, designers, and domain
              leaders to bridge the gap between theory and industry-grade
              reality.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <NavLink
                to="/mentors"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm shadow-md shadow-blue-600/20 transition-all"
              >
                <span>Find Your Mentor</span>
                <HiArrowRight size={16} />
              </NavLink>

              <NavLink
                to="/signup/mentor"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/95 hover:bg-slate-50 text-slate-800 font-semibold text-sm border border-slate-200 shadow-sm transition-all"
              >
                <HiUserPlus size={16} className="text-slate-600" />
                <span>Become a Mentor</span>
              </NavLink>
            </div>
          </div>
        </div>

        {/* Dots + Forward-Only Next Control */}
        <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2">
            {HERO_BANNERS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectBanner(idx)}
                aria-label={`Banner ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  activeDot === idx
                    ? "w-6 bg-[#1D4ED8]"
                    : "w-2 bg-white/80 hover:bg-white"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNextBanner}
            aria-label="Next banner"
            className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-800 border border-slate-200 shadow-sm flex items-center justify-center transition-colors"
          >
            <HiChevronRight size={16} />
          </button>
        </div>
      </section>

      {/* Overlapping Stats Strip */}
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 -mt-9 relative z-20">
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-lg grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
          <div className="p-5 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1D4ED8] flex items-center justify-center shrink-0">
              <HiUsers size={20} />
            </div>
            <div>
              <div className="text-xl font-extrabold text-slate-950">10K+</div>
              <div className="text-xs text-slate-500">Students Empowered</div>
            </div>
          </div>

          <div className="p-5 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <HiBriefcase size={20} />
            </div>
            <div>
              <div className="text-xl font-extrabold text-slate-950">1K+</div>
              <div className="text-xs text-slate-500">Industry Mentors</div>
            </div>
          </div>

          <div className="p-5 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
              <HiStar size={20} />
            </div>
            <div>
              <div className="text-xl font-extrabold text-slate-950">4.8/5</div>
              <div className="text-xs text-slate-500">User Rating</div>
            </div>
          </div>

          <div className="p-5 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1D4ED8] flex items-center justify-center shrink-0">
              <HiBolt size={20} />
            </div>
            <div className="text-sm font-bold text-slate-800">
              Trusted Platform
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose MentorHub Bento Grid + Navy CTA Card */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-2 mb-8">
          <span className="inline-block px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-semibold text-[#1D4ED8]">
            Why Choose MentorHub?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Your Bridge to a Better Career
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Get personalized guidance, expert insights, and career-ready skills
            from the best in the industry.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md hover:border-blue-200 transition-all flex flex-col justify-between space-y-4"
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center ${item.iconBg}`}
                >
                  <Icon size={18} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}

          <div className="rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#172554] to-[#1E3A8A] text-white p-5 flex flex-col justify-between space-y-4 shadow-md">
            <div className="space-y-1.5">
              <h3 className="text-base font-extrabold leading-snug">
                Let&apos;s build your career together!
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Join MentorHub today and take the next step towards your dreams.
              </p>
            </div>
            <NavLink
              to="/signup/student"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-slate-900 hover:bg-blue-50 text-xs font-bold transition-colors w-fit"
            >
              <span>Get Started</span>
              <HiArrowRight size={13} />
            </NavLink>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about-section" className="py-12 bg-white border-y border-slate-200/80 sm:py-20">
        <div className="max-w-6xl px-6 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative order-2 lg:order-1">
<div className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
  <img
    src={aboutBanner}
    alt="Mentors and students collaborating on MentorHub"
    className="object-cover object-top w-full h-80 sm:h-96 lg:h-[420px] hover:scale-105 transition-transform duration-500"
  />
</div>
              <div className="absolute -bottom-5 -right-5 hidden sm:flex items-center gap-3 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-slate-100 shadow-xl">
                <div className="p-3 bg-blue-50 text-[#1D4ED8] rounded-xl font-bold">
                  1:1
                </div>
                <div className="text-xs">
                  <p className="font-bold text-slate-800">Direct Guidance</p>
                  <p className="text-slate-500">Live code &amp; career reviews</p>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-6">
              <div className="inline-block text-xs font-bold uppercase tracking-wider text-[#1D4ED8] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                About the platform
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                What is MentorHub?
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                <span className="font-semibold text-slate-900">MentorHub</span>{" "}
                connects ambitious learners with seasoned practitioners. Get
                customized advice, work through real-world software architecture
                problems, and navigate technical interview challenges with
                confidence.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <NavLink
                  to="/signup/student"
                  className="px-6 py-3 font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg shadow-sm transition-all"
                >
                  Get started
                </NavLink>
                <NavLink
                  to="/mentors"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors"
                >
                  Explore Mentors
                  <HiArrowRight className="w-4 h-4" />
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities / Features Section */}
      <section className="py-12 bg-[#F8FAFC] sm:py-20">
        <div className="max-w-6xl px-6 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="inline-block text-xs font-bold uppercase tracking-wider text-[#1D4ED8] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
              Capabilities
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Empowering You with Tailored Mentorship
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Discover structured guidance built to sharpen practical technical
              aptitude, career navigation, and strategic roadmaps.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((item) => (
              <div
                key={item.title}
                className="group p-7 bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-center w-11 h-11 mb-5 rounded-xl bg-blue-50 text-[#1D4ED8] group-hover:bg-[#1D4ED8] group-hover:text-white transition-all duration-300">
                    <HiBolt className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {item.desc}
                  </p>
                </div>
                <NavLink
                  to="/mentors"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors"
                >
                  Learn more
                  <HiArrowRight className="w-3.5 h-3.5" />
                </NavLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-12 bg-white border-y border-slate-200/80 sm:py-20">
        <div className="max-w-6xl px-6 mx-auto">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <div className="inline-block text-xs font-bold uppercase tracking-wider text-[#1D4ED8] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full mb-3">
                  Streamlined Process
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  Start mentoring in minutes
                </h2>
                <p className="text-slate-600 mt-2 text-base sm:text-lg">
                  Follow straightforward milestones to match, schedule, and
                  commence your structured journey.
                </p>
              </div>

              <div className="space-y-4">
                {steps.map((step, idx) => (
                  <div key={step.title} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-50 text-[#1D4ED8] border border-blue-100 font-bold text-xs">
                        {idx + 1}
                      </div>
                      {idx < steps.length - 1 && (
                        <div className="w-0.5 h-full bg-slate-200 my-1" />
                      )}
                    </div>
                    <div className="pb-5">
                      <h4 className="text-base font-bold text-slate-900">
                        {step.title}
                      </h4>
                      <p className="text-sm text-slate-600 mt-0.5">
                        {step.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

<div className="lg:col-span-5 relative">
  <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200">
    <img
      className="object-cover object-top w-full h-[360px] sm:h-[460px] lg:h-[540px]"
      src={processBanner}
      alt="Mentor reviewing code and career roadmap with a student"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
    <div className="absolute bottom-6 left-6 right-6 text-white">
      <p className="text-sm font-medium text-blue-200">
        Direct Feedback Loop
      </p>
      <p className="text-lg font-bold">
        Bridge experience gaps with active guidance
      </p>
    </div>
  </div>
</div>
          </div>
        </div>
      </section>

      {/* Categories / Directory Section */}
      <section className="py-12 bg-[#F8FAFC] sm:py-20">
        <div className="max-w-6xl px-6 mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-block text-xs font-bold uppercase tracking-wider text-[#1D4ED8] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                Expertise Directory
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
                Find the Perfect Mentor for Your Path
              </h2>
              <p className="text-slate-600 text-base">
                Explore diverse domains curated to match your exact professional
                growth objectives.
              </p>
            </div>
            <NavLink
              to="/mentors"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] hover:text-white bg-blue-50 hover:bg-[#1D4ED8] px-5 py-2.5 rounded-lg border border-blue-200 transition-all shrink-0"
            >
              <span>Browse All Categories</span>
              <HiArrowRight className="text-xs" />
            </NavLink>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, idx) => {
              const IconComponent = cat.icon;
              return (
                <NavLink
                  key={idx}
                  to="/mentors"
                  className="group p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md hover:border-blue-300 hover:-translate-y-0.5 transition-all duration-300 flex items-start gap-4"
                >
                  <div className="p-3 rounded-xl bg-blue-50 text-[#1D4ED8] group-hover:bg-[#1D4ED8] group-hover:text-white transition-colors shrink-0">
                    <IconComponent size={22} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-[#1D4ED8] transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>
                </NavLink>
              );
            })}
          </div>
        </div>
      </section>

      {/* Top Mentors Section */}
      <section className="py-12 bg-white border-t border-slate-200/80 sm:py-20">
        <div className="max-w-6xl px-6 mx-auto">
          <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
              Meet Our Mentors
            </h2>
            <NavLink
              to="/mentors"
              className="text-sm font-semibold text-[#1D4ED8] hover:underline"
            >
              View all →
            </NavLink>
          </div>
          <TopMentors />
        </div>
      </section>

      {/* Pricing Section */}
      <section className="relative overflow-hidden bg-[#0F172A] py-12 text-white sm:py-20">
        <div className="max-w-6xl px-6 mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Flexible Pricing for Every Journey
            </h2>
            <p className="text-slate-400 text-base">
              Select the cadence that mirrors your career aspirations.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between p-8 rounded-2xl transition-all duration-300 ${
                  plan.highlight
                    ? "bg-slate-800/90 border-2 border-[#3B82F6] shadow-2xl scale-105"
                    : "bg-slate-800/40 border border-slate-700/60 hover:border-slate-600"
                }`}
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-white">
                      {plan.name}
                    </h3>
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                        plan.highlight
                          ? "bg-blue-500/20 text-blue-300 border border-blue-400/30"
                          : "bg-slate-700 text-slate-300"
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl font-extrabold text-white">
                      {plan.price}
                    </span>
                    <span className="text-slate-400 text-sm">
                      {plan.period}
                    </span>
                  </div>

                  <ul className="space-y-3 mb-8 text-sm text-slate-300">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5">
                        <svg
                          className="w-4 h-4 text-emerald-400 shrink-0"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <NavLink
                  to="/signup/student"
                  className={`w-full py-3 rounded-lg font-semibold text-sm text-center transition-all duration-200 ${
                    plan.highlight
                      ? "bg-[#1D4ED8] hover:bg-[#1E40AF] text-white shadow-lg shadow-blue-600/30"
                      : "bg-slate-700 hover:bg-slate-600 text-white"
                  }`}
                >
                  Choose Plan
                </NavLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq-section" className="bg-white py-12 sm:py-20">
        <div className="max-w-3xl px-6 mx-auto">
          <div className="text-center mb-12 space-y-3">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Everything you need to know about starting your mentorship
              experience.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((item, idx) => (
              <div
                key={item.q}
                className="border border-slate-200 rounded-xl overflow-hidden transition-colors"
              >
                <button
                  className="flex items-center justify-between w-full px-6 py-4 text-left font-semibold text-slate-900 hover:bg-slate-50 transition-colors"
                  onClick={() => toggleFAQ(idx)}
                >
                  <span className="text-base sm:text-lg">{item.q}</span>
                  <span className="ml-4 text-xl font-light text-slate-400">
                    {isOpen[idx] ? "−" : "+"}
                  </span>
                </button>
                {isOpen[idx] && (
                  <div className="px-6 pb-4 pt-1 text-sm sm:text-base text-slate-600 border-t border-slate-100 bg-slate-50/50">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;