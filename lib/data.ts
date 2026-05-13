import { allocations, auditLogs, currentUser, incidents, notifications, schoolDirectory, usageLogs, users } from "@/lib/mock-data";
import { createClient } from "@/lib/supabase/server";

export async function getCurrentUser() {
  const supabase = await createClient();
  if (!supabase) return currentUser;

  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return currentUser;

  const { data } = await supabase
    .from("profiles")
    .select("id,email,full_name,role,school_ids")
    .eq("id", auth.user.id)
    .single();

  if (!data) return currentUser;

  return {
    id: data.id,
    email: data.email,
    fullName: data.full_name,
    role: data.role,
    schoolIds: data.school_ids ?? []
  };
}

export async function getDashboardData() {
  const supabase = await createClient();
  if (!supabase) {
    return { schools: schoolDirectory, users, usageLogs, allocations, incidents, auditLogs, notifications };
  }

  const [schoolsRes, usersRes, usageRes, allocationsRes, incidentsRes, auditRes, notificationsRes] = await Promise.all([
    supabase.from("schools").select("*").order("name"),
    supabase.from("profiles").select("*").order("full_name"),
    supabase.from("classroom_usage_logs").select("*").order("created_at", { ascending: false }),
    supabase.from("device_allocations").select("*").order("created_at", { ascending: false }),
    supabase.from("device_incidents").select("*").order("created_at", { ascending: false }),
    supabase.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(30),
    supabase.from("notifications").select("*").order("created_at", { ascending: false }).limit(30)
  ]);

  return {
    schools: schoolsRes.data ?? schoolDirectory,
    users: usersRes.data ?? users,
    usageLogs: usageRes.data ?? usageLogs,
    allocations: allocationsRes.data ?? allocations,
    incidents: incidentsRes.data ?? incidents,
    auditLogs: auditRes.data ?? auditLogs,
    notifications: notificationsRes.data ?? notifications
  };
}
