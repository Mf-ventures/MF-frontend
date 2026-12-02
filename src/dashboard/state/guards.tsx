import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useDashboardSession } from "./DashboardProvider";
import { dashboardPath } from "./paths";
import { EmptyState } from "@/dashboard/components";
import type { Role } from "@/dashboard/types";

export function RequireAuth({ children }: { children: ReactNode }) {
  const { user, authReady } = useDashboardSession();
  if (!authReady) return null;
  if (!user) return <Navigate to={dashboardPath("login")} replace />;
  return <>{children}</>;
}

export function RequireRole({ allow, children }: { allow: Role[]; children: ReactNode }) {
  const { user } = useDashboardSession();
  if (!user) return null;
  if (!allow.includes(user.role)) {
    return <EmptyState message="You don't have permission to view this page." />;
  }
  return <>{children}</>;
}
