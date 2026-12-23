// Purpose: Renders the reusable React Otp Verification Modal interface.
// Flow: Receives props or store state, handles interactions, renders JSX, and exports the component.

import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Spin } from "antd";
import { HiShieldCheck, HiXMark } from "react-icons/hi2";
import auth from "../apiManger/auth";
import useUserStore from "../store/user";
import { setToken } from "../helper";

const OtpVerificationModal = ({ email, isOpen, onClose }) => {
  const navigate = useNavigate();
  const { setUser } = useUserStore();
  const [otpDigits, setOtpDigits] = useState(["", "", "", "", "", ""]);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [cooldown, setCooldown] = useState(60);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (!isOpen) return;
    setOtpDigits(["", "", "", "", "", ""]);
    setCooldown(60);
    setTimeout(() => inputRefs.current[0]?.focus(), 100);
  }, [isOpen, email]);

  useEffect(() => {
    if (!isOpen || cooldown <= 0) return;
    const timer = setInterval(() => setCooldown((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [isOpen, cooldown]);

  if (!isOpen) return null;

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const next = [...otpDigits];
    next[index] = value.slice(-1);
    setOtpDigits(next);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    const next = [...otpDigits];
    pasted.split("").forEach((char, idx) => {
      next[idx] = char;
    });
    setOtpDigits(next);
    const focusIdx = Math.min(pasted.length, 5);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    const otp = otpDigits.join("");
    if (otp.length !== 6) {
      toast.error("Please enter the 6-digit verification code.");
      return;
    }

    setIsVerifying(true);
    try {
      const response = await auth.verifyOtp({ email, otp });
      setUser(response.data.user);
      const accessToken =
        response.data.tokens?.access?.token || response.data.token;
      setToken(accessToken);

      toast.success("Email verified! Welcome to MentorHub.");
      onClose();
      if (response.data.user?.role === "admin") {
        navigate("/dashboard/admin");
      } else {
        navigate("/");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Invalid or expired OTP.");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    if (cooldown > 0 || isResending) return;
    setIsResending(true);
    try {
      await auth.resendOtp({ email });
      toast.success("New verification code sent!");
      setCooldown(60);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to resend OTP.");
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-slate-950/60 px-4 py-4 backdrop-blur-[2px] sm:items-center">
      <div className="relative my-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl space-y-6 sm:p-7">
        <button
          onClick={onClose}
          type="button"
          aria-label="Close verification modal"
          className="absolute right-4 top-4 text-slate-400 hover:text-slate-700"
        >
          <HiXMark size={22} />
        </button>

        <div className="text-center space-y-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-[#1D4ED8] border border-blue-100">
            <HiShieldCheck size={26} />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">
            Verify Your Email
          </h2>
          <p className="text-sm text-slate-500">
            We sent a 6-digit code to{" "}
            <span className="font-semibold text-slate-800">{email}</span>
          </p>
        </div>

        <form onSubmit={handleVerify} className="space-y-5">
          <div className="flex justify-center gap-1.5 sm:gap-2.5" onPaste={handlePaste}>
            {otpDigits.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="h-11 w-8 rounded-xl border border-slate-300 text-center text-lg font-bold text-slate-900 shadow-sm focus:border-[#1D4ED8] focus:outline-none focus:ring-4 focus:ring-[#1D4ED8]/20 sm:h-12 sm:w-11"
              />
            ))}
          </div>

          <button
            type="submit"
            disabled={isVerifying}
            className="w-full h-11 rounded-lg font-semibold text-sm text-white bg-[#1D4ED8] hover:bg-[#1E40AF] shadow-sm transition-colors flex items-center justify-center"
          >
            {isVerifying ? <Spin size="small" /> : "Verify & Continue"}
          </button>
        </form>

        <div className="text-center text-sm text-slate-500">
          Didn&apos;t receive the code?{" "}
          <button
            type="button"
            onClick={handleResend}
            disabled={cooldown > 0 || isResending}
            className={`font-semibold ${
              cooldown > 0
                ? "text-slate-400 cursor-not-allowed"
                : "text-[#1D4ED8] hover:underline"
            }`}
          >
            {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend OTP"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OtpVerificationModal;