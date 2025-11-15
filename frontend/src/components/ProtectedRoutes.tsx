import React from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "../hooks";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const auth = useAppSelector((s) => s.auth);

  // prevent crash if state is not ready
  if (!auth || !auth.user) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
