// Purpose: Renders the reusable React Google Auth Button interface.
// Flow: Receives props or store state, handles interactions, renders JSX, and exports the component.

import React, { useEffect, useRef, useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import auth from "../apiManger/auth";
import useUserStore from "../store/user";
import { setToken } from "../helper";

const isSafeRedirect = (target) =>
  typeof target === "string" && target.startsWith("/") && !target.startsWith("//");

const GoogleAuthButton = ({ role = "student" }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setUser } = useUserStore();
  const buttonContainerRef = useRef(null);
  const [buttonWidth, setButtonWidth] = useState(() =>
    typeof window === "undefined"
      ? 280
      : Math.min(356, Math.max(200, window.innerWidth - 80))
  );

  useEffect(() => {
    const container = buttonContainerRef.current;
    if (!container) return undefined;

    const updateWidth = () => {
      const availableWidth = Math.floor(container.clientWidth - 4);
      setButtonWidth(Math.min(356, Math.max(200, availableWidth)));
    };

    updateWidth();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateWidth);
      return () => window.removeEventListener("resize", updateWidth);
    }

    const observer = new ResizeObserver(updateWidth);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const handleSuccess = async (credentialResponse) => {
    try {
      const response = await auth.googleLogin({
        credential: credentialResponse.credential,
        role,
      });

      const loggedInUser = response?.data?.user;
      setUser(loggedInUser);

      const accessToken =
        response?.data?.tokens?.access?.token || response?.data?.token;
      if (accessToken) {
        setToken(accessToken);
      }

      toast.success("Signed in with Google!");

      const redirectTarget = new URLSearchParams(location.search).get("redirect");
      if (isSafeRedirect(redirectTarget)) {
        navigate(redirectTarget, { replace: true });
      } else if (loggedInUser?.role === "admin") {
        navigate("/dashboard/admin", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (error) {
      console.error("Google login error:", error);
      toast.error(
        error?.response?.data?.message || "Google authentication failed."
      );
    }
  };

  return (
    <div className="w-full flex justify-center">
      <div
        ref={buttonContainerRef}
        className="w-full max-w-[360px] rounded-full p-0.5 bg-blue-50/80 border border-blue-100 flex justify-center"
      >
        <GoogleLogin
          onSuccess={handleSuccess}
          onError={() => toast.error("Google sign-in was cancelled or failed.")}
          theme="outline"
          size="large"
          width={String(buttonWidth)}
          text="continue_with"
          shape="pill"
        />
      </div>
    </div>
  );
};

export default GoogleAuthButton;