import type { Role } from "@/lib/types";

export const roleLabels: Record<Role, string> = {
  teacher: "Teacher",
  it_coordinator: "IT Coordinator",
  admin: "Learnit Team",
  viewer: "Ministry / Sponsor"
};

export const roleHome: Record<Role, string> = {
  teacher: "/reports/usage",
  it_coordinator: "/dashboard/school",
  admin: "/dashboard/admin",
  viewer: "/dashboard/ministry"
};

export const rolePermissions: Record<Role, string[]> = {
  teacher: [
    "submit:usage",
    "submit:allocation",
    "submit:incident",
    "read:own_reports"
  ],
  it_coordinator: [
    "read:assigned_schools",
    "update:incident_status",
    "read:allocation_summary"
  ],
  admin: [
    "read:national",
    "manage:users",
    "manage:schools",
    "export:reports",
    "receive:alerts"
  ],
  viewer: [
    "read:national_dashboard",
    "read:participation",
    "read:device_health"
  ]
};

export function canAccess(role: Role, path: string) {
  if (role === "admin") return true;
  if (path.startsWith("/dashboard/ministry")) return role === "viewer" || role === "admin";
  if (path.startsWith("/dashboard/school")) return role === "it_coordinator" || role === "teacher";
  if (path.startsWith("/admin")) return role === "admin";
  if (path.startsWith("/reports")) return role !== "viewer";
  return true;
}
