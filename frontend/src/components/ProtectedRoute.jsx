// Purpose: Renders the reusable React Protected Route interface.
// Flow: Receives props or store state, handles interactions, renders JSX, and exports the component.

import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import useUserStore from "../store/user";
import { getToken } from "../helper";

const isSafeRedirect = (target) =>
  typeof target === "string" && target.startsWith("/") && !target.startsWith("//");

const ProtectedRoute = ({ children, roles }) => {
  const { user } = useUserStore();
  const location = useLocation();
  const token = getToken();

  if (!user || !token) {
    const requestedPath = `${location.pathname}${location.search}`;
    const redirectParam = isSafeRedirect(requestedPath)
      ? `?redirect=${encodeURIComponent(requestedPath)}`
      : "";
    return <Navigate to={`/signin${redirectParam}`} replace />;
  }

  if (Array.isArray(roles) && roles.length > 0 && !roles.includes(user.role)) {
    return (
      <Navigate
        to={user.role === "admin" ? "/dashboard/admin" : "/dashboard/profile"}
        replace
      />
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;