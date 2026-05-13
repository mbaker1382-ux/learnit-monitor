import { AppShell } from "@/components/app-shell";
import { getCurrentUser } from "@/lib/data";
import { notifications, schoolDirectory } from "@/lib/mock-data";

export default async function SchoolsPage() {
  const user = await getCurrentUser();

  return (
    <AppShell user={user} notifications={notifications}>
      <section className="glass-panel rounded-lg p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase text-learnit-purple dark:text-learnit-orchid">National network</p>
            <h2 className="text-2xl font-black">School management</h2>
          </div>
          <button className="touch-target bg-learnit-purple font-bold text-white">Add School</button>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {schoolDirectory.map((school) => (
            <article key={school.id} className="rounded-lg border border-slate-200 bg-white/75 p-4 dark:border-white/10 dark:bg-white/5">
              <p className="text-lg font-black">{school.name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{school.parish}, {school.region}</p>
              <div className="mt-4 flex items-center justify-between rounded-lg bg-learnit-purple/8 px-3 py-2 text-sm">
                <span className="font-semibold">Weekly target</span>
                <span className="font-black text-learnit-purple dark:text-learnit-orchid">{school.expectedWeeklyReports}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
