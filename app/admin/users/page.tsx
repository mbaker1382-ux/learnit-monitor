import { AppShell } from "@/components/app-shell";
import { getCurrentUser } from "@/lib/data";
import { notifications, users } from "@/lib/mock-data";
import { roleLabels } from "@/lib/roles";

export default async function UsersPage() {
  const user = await getCurrentUser();

  return (
    <AppShell user={user} notifications={notifications}>
      <section className="glass-panel rounded-lg p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase text-learnit-purple dark:text-learnit-orchid">Access control</p>
            <h2 className="text-2xl font-black">User management</h2>
          </div>
          <button className="touch-target bg-learnit-purple font-bold text-white">Invite User</button>
        </div>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr>
                <th className="px-3 py-3">Name</th>
                <th className="px-3 py-3">Email</th>
                <th className="px-3 py-3">Role</th>
                <th className="px-3 py-3">School Scope</th>
                <th className="px-3 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {users.map((profile) => (
                <tr key={profile.id} className="border-t border-slate-200 dark:border-white/10">
                  <td className="px-3 py-4 font-bold">{profile.fullName}</td>
                  <td className="px-3 py-4">{profile.email}</td>
                  <td className="px-3 py-4">{roleLabels[profile.role]}</td>
                  <td className="px-3 py-4">{profile.schoolIds.length ? `${profile.schoolIds.length} assigned` : "National"}</td>
                  <td className="px-3 py-4"><span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">Active</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}
