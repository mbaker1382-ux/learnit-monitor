import { AppShell } from "@/components/app-shell";
import { ParticipationChart, UsageTrendChart } from "@/components/charts";
import { KpiCard } from "@/components/kpi-card";
import { Activity, BarChart3, School, TabletSmartphone } from "lucide-react";
import { nationalStats, participationBySchool, usageTrend } from "@/lib/analytics";
import { getCurrentUser } from "@/lib/data";
import { notifications } from "@/lib/mock-data";

export default async function MinistryDashboardPage() {
  const user = await getCurrentUser();

  return (
    <AppShell user={user} notifications={notifications}>
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <KpiCard label="National Compliance" value={`${nationalStats.compliance}%`} detail="Weekly school participation" icon={Activity} />
          <KpiCard label="Reporting Schools" value={String(nationalStats.schools)} detail="Active Learnit network" icon={School} tone="sky" />
          <KpiCard label="Device Touchpoints" value={String(nationalStats.devicesActive)} detail="Classroom devices reported" icon={TabletSmartphone} tone="mint" />
          <KpiCard label="Incident Rate" value={`${nationalStats.incidentRate}%`} detail="Against operational reports" icon={BarChart3} tone="gold" />
        </div>
        <section className="glass-panel rounded-lg p-5">
          <h2 className="text-xl font-black">Executive participation view</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Dashboard-only analytics for Ministry and sponsor oversight.</p>
          <ParticipationChart data={participationBySchool} />
        </section>
        <section className="glass-panel rounded-lg p-5">
          <h2 className="text-xl font-black">National usage momentum</h2>
          <UsageTrendChart data={usageTrend} />
        </section>
      </div>
    </AppShell>
  );
}
