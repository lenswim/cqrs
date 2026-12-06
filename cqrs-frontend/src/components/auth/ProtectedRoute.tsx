import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { Spinner } from "@chakra-ui/react";
import { useAuth } from "../../contexts/AuthContext";
import { getProtectedRouteDecision } from "../../util/auth";

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isLoading, isAuthenticated } = useAuth();
  const decision = getProtectedRouteDecision(isLoading, isAuthenticated);

  if (decision === "loading") return <Spinner />;
  if (decision === "redirect") return <Navigate to="/" replace />;
  return children;
}
