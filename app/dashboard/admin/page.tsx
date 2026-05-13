import { AppShell } from "@/components/app-shell";
import { NationalDashboard } from "@/components/dashboard-panels";
import { getCurrentUser } from "@/lib/data";
import { notifications } from "@/lib/mock-data";

export default async function AdminDashboardPage() {
  const user = await getCurrentUser();

  return (
    <AppShell user={user} notifications={notifications}>
      <NationalDashboard />
    </AppShell>
  );
}
