import { Activity, ClipboardCheck, School, TabletSmartphone } from "lucide-react";
import { AllocationChart, IncidentStatusChart, ParticipationChart, UsageTrendChart } from "@/components/charts";
import { ExportActions } from "@/components/export-actions";
import { KpiCard } from "@/components/kpi-card";
import { allocationMovement, incidentStatus, nationalStats, participationBySchool, usageTrend } from "@/lib/analytics";
import { auditLogs, incidents, notifications } from "@/lib/mock-data";

export function NationalDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Total Reports" value={String(nationalStats.reports)} detail="Live national submissions" icon={ClipboardCheck} />
        <KpiCard label="Schools Online" value={String(nationalStats.schools)} detail="Caribbean primary network" icon={School} tone="sky" />
        <KpiCard label="Active Devices" value={String(nationalStats.devicesActive)} detail="Reported in usage logs" icon={TabletSmartphone} tone="mint" />
        <KpiCard label="Compliance" value={`${nationalStats.compliance}%`} detail="Weekly reporting target" icon={Activity} tone="gold" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
        <section className="glass-panel rounded-lg p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black">Usage trends</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Tablet minutes captured across Learnit classrooms.</p>
            </div>
            <ExportActions />
          </div>
          <UsageTrendChart data={usageTrend} />
        </section>

        <section className="glass-panel rounded-lg p-5">
          <h2 className="text-xl font-black">Incident health</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Open, active, and resolved cases.</p>
          <IncidentStatusChart data={incidentStatus} />
          <div className="grid gap-2">
            {incidents.map((incident) => (
              <div key={incident.id} className="rounded-lg border border-slate-200 bg-white/72 p-3 text-sm dark:border-white/10 dark:bg-white/5">
                <p className="font-bold">{incident.deviceId}</p>
                <p className="text-slate-500 dark:text-slate-400">{incident.school} · {incident.status}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <section className="glass-panel rounded-lg p-5">
          <h2 className="text-xl font-black">School participation</h2>
          <ParticipationChart data={participationBySchool} />
        </section>
        <section className="glass-panel rounded-lg p-5">
          <h2 className="text-xl font-black">Allocation movement</h2>
          <AllocationChart data={allocationMovement} />
        </section>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <section className="glass-panel rounded-lg p-5">
          <h2 className="text-xl font-black">Live notifications</h2>
          <div className="mt-4 grid gap-3">
            {notifications.map((item) => (
              <div key={item.id} className="rounded-lg border border-slate-200 bg-white/72 p-4 dark:border-white/10 dark:bg-white/5">
                <p className="font-bold">{item.title}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{item.body}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="glass-panel rounded-lg p-5">
          <h2 className="text-xl font-black">Audit activity</h2>
          <div className="mt-4 grid gap-3">
            {auditLogs.map((item) => (
              <div key={item.id} className="rounded-lg border border-slate-200 bg-white/72 p-4 dark:border-white/10 dark:bg-white/5">
                <p className="font-bold">{item.actor}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{item.action} · {item.entity}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
