import { AppShell } from "@/components/app-shell";
import { ReportForm } from "@/components/report-form";
import { getCurrentUser } from "@/lib/data";
import { notifications } from "@/lib/mock-data";

export default async function IncidentReportPage() {
  const user = await getCurrentUser();
  return (
    <AppShell user={user} notifications={notifications}>
      <ReportForm kind="incident" />
    </AppShell>
  );
}
