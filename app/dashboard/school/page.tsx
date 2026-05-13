import { AppShell } from "@/components/app-shell";
import { AllocationChart, IncidentStatusChart } from "@/components/charts";
import { KpiCard } from "@/components/kpi-card";
import { BookOpenCheck, ClipboardCheck, FileWarning, TabletSmartphone } from "lucide-react";
import { allocationMovement, incidentStatus } from "@/lib/analytics";
import { getCurrentUser } from "@/lib/data";
import { allocations, incidents, notifications, usageLogs } from "@/lib/mock-data";

export default async function SchoolDashboardPage() {
  const user = await getCurrentUser();
  const school = "May Pen Primary";
  const schoolUsage = usageLogs.filter((item) => item.school === school);
  const schoolIncidents = incidents.filter((item) => item.school === school);
  const schoolAllocations = allocations.filter((item) => item.school === school);

  return (
    <AppShell user={user} notifications={notifications}>
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <KpiCard label="Usage Logs" value={String(schoolUsage.length)} detail={school} icon={BookOpenCheck} />
          <KpiCard label="Allocations" value={String(schoolAllocations.length)} detail="Cabinet movement" icon={TabletSmartphone} tone="mint" />
          <KpiCard label="Incidents" value={String(schoolIncidents.length)} detail="Device issues" icon={FileWarning} tone="gold" />
          <KpiCard label="Returns Complete" value="97%" detail="Tablet return rate" icon={ClipboardCheck} tone="sky" />
        </div>
        <div className="grid gap-4 xl:grid-cols-2">
          <section className="glass-panel rounded-lg p-5">
            <h2 className="text-xl font-black">School allocation tracking</h2>
            <AllocationChart data={allocationMovement.filter((item) => item.school === "May Pen")} />
          </section>
          <section className="glass-panel rounded-lg p-5">
            <h2 className="text-xl font-black">Incident status</h2>
            <IncidentStatusChart data={incidentStatus} />
          </section>
        </div>
        <section className="glass-panel rounded-lg p-5">
          <h2 className="text-xl font-black">Classroom usage history</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-3 py-3">Date</th>
                  <th className="px-3 py-3">Teacher</th>
                  <th className="px-3 py-3">Grade</th>
                  <th className="px-3 py-3">Duration</th>
                  <th className="px-3 py-3">Devices</th>
                </tr>
              </thead>
              <tbody>
                {schoolUsage.map((item) => (
                  <tr key={item.id} className="border-t border-slate-200 dark:border-white/10">
                    <td className="px-3 py-4 font-semibold">{item.date}</td>
                    <td className="px-3 py-4">{item.teacherName}</td>
                    <td className="px-3 py-4">{item.gradeClass}</td>
                    <td className="px-3 py-4">{item.durationMinutes} min</td>
                    <td className="px-3 py-4">{item.numberOfDevices}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
