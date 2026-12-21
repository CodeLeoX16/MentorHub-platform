// Purpose: Renders the reusable React Google Auth Button interface.
// Flow: Receives props or store state, handles interactions, renders JSX, and exports the component.

import React from "react";
import { GoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import auth from "../apiManger/auth";
import useUserStore from "../store/user";
import { setToken } from "../helper";

const GoogleAuthButton = ({ role = "student" }) => {
  const navigate = useNavigate();
  const { setUser } = useUserStore();

  const handleSuccess = async (credentialResponse) => {
    try {
      const response = await auth.googleLogin({
        credential: credentialResponse.credential,
        role,
      });

      setUser(response.data.user);
      const accessToken = response.data.tokens?.access?.token || response.data.token;
      setToken(accessToken);

      toast.success("Signed in with Google!");
      if (response.data.user?.role === "admin") {
        navigate("/dashboard/admin");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error("Google login error:", error);
      toast.error(error?.response?.data?.message || "Google authentication failed.");
    }
  };

  return (
    <div className="w-full flex justify-center">
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => toast.error("Google sign-in was cancelled or failed.")}
        theme="outline"
        size="large"
        width="360"
        text="continue_with"
        shape="pill"
      />
    </div>
  );
};

export default GoogleAuthButton;