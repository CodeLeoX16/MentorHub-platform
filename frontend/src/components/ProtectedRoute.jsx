// Purpose: Renders the reusable React Protected Route interface.
// Flow: Receives props or store state, handles interactions, renders JSX, and exports the component.

import React from "react";
import useUserStore from "../store/user";
import { Navigate } from "react-router-dom";

const ProtectedRoute = (props) => {
  const { children } = props;
  const { user } = useUserStore();

  if (!user) {
    // TODO: add redirect query
    return <Navigate to="/signin" />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
   