export const IS_DASHBOARD_HOST =
  typeof window !== "undefined" && window.location.hostname.startsWith("dashboard.");

export function dashboardPath(path = "") {
  const clean = path.replace(/^\/+/, "");
  if (IS_DASHBOARD_HOST) return clean ? `/${clean}` : "/";
  return clean ? `/dashboard/${clean}` : "/dashboard";
}

export function resolveDashboardHref(href: string) {
  if (!IS_DASHBOARD_HOST) return href;
  if (href === "/dashboard") return "/";
  if (href.startsWith("/dashboard/")) return href.slice("/dashboard".length);
  return href;
}
