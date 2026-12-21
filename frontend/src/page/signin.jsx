// Purpose: Renders the React Signin page.
// Flow: Loads state or API data, handles interactions, renders JSX, and exports the page.

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { NavLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import auth from "../apiManger/auth";
import useUserStore from "../store/user";
import { setToken } from "../helper";
import { Spin } from "antd";
import { HiEnvelope, HiLockClosed, HiXMark } from "react-icons/hi2";
import GoogleAuthButton from "../components/GoogleAuthButton";
import OtpVerificationModal from "../components/OtpVerificationModal";
import Home from "./index";

const SignIn = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [otpEmail, setOtpEmail] = useState("");
  const [isOtpOpen, setIsOtpOpen] = useState(false);
  const { setUser } = useUserStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = handleSubmit(async (data) => {
    setIsLoading(true);
    try {
      const response = await auth.signin(data);
      reset();
      setUser(response.data.user);

      const accessToken =
        response.data.tokens?.access?.token || response.data.token;
      setToken(accessToken);

      if (response.data.user?.role === "admin") {
        navigate("/dashboard/admin");
      } else {
        navigate("/");
      }
      toast.success("Login successful!");
    } catch (error) {
      console.error("Sign in error:", error);
      const status = error?.response?.status;
      const message =
        error?.response?.data?.message || "Invalid email or password.";

      if (status === 403) {
        toast.error(message);
        setOtpEmail(data.email);
        setIsOtpOpen(true);
      } else {
        toast.error(message);
      }
    } finally {
      setIsLoading(false);
    }
  });

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Live Home Page Rendered Behind the Modal */}
      <div className="pointer-events-none select-none">
        <Home />
      </div>

      {/* Modal Overlay Directly Over Home Page */}
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 sm:p-6 overflow-y-auto">
        <OtpVerificationModal
          email={otpEmail}
          isOpen={isOtpOpen}
          onClose={() => setIsOtpOpen(false)}
        />

        {/* Centered Split Modal Container */}
        <div className="relative w-full max-w-[960px] bg-white rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[560px] my-auto">
          {/* Top-Right Close Button (✕) */}
          <button
            type="button"
            aria-label="Close"
            onClick={() => navigate("/")}
            className="absolute right-4 top-4 z-20 p-2 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <HiXMark size={22} />
          </button>

          {/* Left Column: Background Image & Text */}
          <div className="hidden lg:flex lg:col-span-5 relative flex-col justify-between p-8 bg-[url('https://images.unsplash.com/photo-1616763355603-9755a640a287?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80')] bg-cover bg-center">
            <div className="absolute inset-0 bg-slate-900/65" />

            <div className="relative z-10 space-y-3 my-auto">
              <h2 className="text-3xl font-extrabold text-white tracking-tight">
                MentorHub
              </h2>
              <p className="text-slate-200 text-sm leading-relaxed">
                Welcome back! Sign in to continue accessing MentorHub services.
              </p>
            </div>

            <div className="relative z-10 text-xs text-slate-300/80">
              1:1 Live Mentorship &amp; Career Guidance
            </div>
          </div>

          {/* Right Column: Elevated White Card Form inside Split Modal */}
          <div className="lg:col-span-7 bg-[#FAFAFA] flex items-center justify-center p-6 sm:p-10">
            <div className="w-full max-w-[400px] bg-white rounded-2xl border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.06)] p-6 sm:p-8 space-y-5">
              <div className="space-y-1">
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  Sign In
                </h1>
                <p className="text-xs text-slate-500">
                  Sign in to access your account
                </p>
              </div>

              <form onSubmit={onSubmit} className="space-y-4">
                {/* Email Field */}
                <div className="space-y-1">
                  <label
                    htmlFor="email"
                    className="block text-[11px] font-bold uppercase tracking-wider text-slate-600"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 pointer-events-none">
                      <HiEnvelope size={17} />
                    </span>
                    <input
                      type="email"
                      id="email"
                      className={`block w-full h-11 pl-10 pr-4 text-sm text-slate-900 bg-white border ${
                        errors.email
                          ? "border-rose-500 focus:ring-rose-500/20"
                          : "border-slate-300 focus:border-[#E06D53] focus:ring-[#E06D53]/20"
                      } rounded-lg focus:outline-none focus:ring-4 transition-all placeholder:text-slate-400`}
                      placeholder="example@example.com"
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Invalid email address",
                        },
                      })}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-xs text-rose-500 font-medium">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Password Field */}
                <div className="space-y-1">
                  <label
                    htmlFor="password"
                    className="block text-[11px] font-bold uppercase tracking-wider text-slate-600"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 pointer-events-none">
                      <HiLockClosed size={17} />
                    </span>
                    <input
                      type="password"
                      id="password"
                      className={`block w-full h-11 pl-10 pr-4 text-sm text-slate-900 bg-white border ${
                        errors.password
                          ? "border-rose-500 focus:ring-rose-500/20"
                          : "border-slate-300 focus:border-[#E06D53] focus:ring-[#E06D53]/20"
                      } rounded-lg focus:outline-none focus:ring-4 transition-all placeholder:text-slate-400`}
                      placeholder="••••••••"
                      {...register("password", {
                        required: "Password is required",
                        minLength: {
                          value: 6,
                          message: "Password must be at least 6 characters long",
                        },
                      })}
                    />
                  </div>
                  {errors.password && (
                    <p className="text-xs text-rose-500 font-medium">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full h-11 rounded-lg font-semibold text-sm transition-all duration-200 flex items-center justify-center ${
                    isLoading
                      ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                      : "bg-[#E06D53] hover:bg-[#d15c42] text-white shadow-md shadow-[#E06D53]/25 active:scale-[0.99]"
                  }`}
                >
                  {isLoading ? <Spin size="small" /> : "Sign in"}
                </button>
              </form>

              {/* Divider + Google Sign-In */}
              <div className="relative flex items-center justify-center">
                <div className="w-full border-t border-slate-200" />
                <span className="bg-white px-3 text-xs text-slate-400 font-medium">
                  or
                </span>
                <div className="w-full border-t border-slate-200" />
              </div>

              <GoogleAuthButton />

              <div className="pt-2 border-t border-slate-100 text-center text-xs text-slate-500 space-y-1.5">
                <p>
                  Don&apos;t have an account yet?{" "}
                  <NavLink
                    to="/signup/student"
                    className="font-semibold text-[#E06D53] hover:underline"
                  >
                    Sign up
                  </NavLink>
                </p>
                <p>
                  Become a{" "}
                  <NavLink
                    to="/signup/mentor"
                    className="font-semibold text-[#E06D53] hover:underline"
                  >
                    Mentor
                  </NavLink>{" "}
                  with us.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;