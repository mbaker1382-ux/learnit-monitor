"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bell,
  BookOpenCheck,
  Building2,
  ClipboardList,
  FileWarning,
  GraduationCap,
  LayoutDashboard,
  Moon,
  QrCode,
  ShieldCheck,
  Sun,
  TabletSmartphone,
  Users
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { NotificationItem, Role, UserProfile } from "@/lib/types";
import { roleLabels } from "@/lib/roles";

const nav = [
  { href: "/dashboard/admin", label: "National", icon: LayoutDashboard, roles: ["admin"] },
  { href: "/dashboard/school", label: "School", icon: Building2, roles: ["teacher", "it_coordinator", "admin"] },
  { href: "/dashboard/ministry", label: "Ministry", icon: BarChart3, roles: ["viewer", "admin"] },
  { href: "/reports/usage", label: "Usage Log", icon: BookOpenCheck, roles: ["teacher", "admin"] },
  { href: "/reports/allocation", label: "Allocation", icon: TabletSmartphone, roles: ["teacher", "admin"] },
  { href: "/reports/incident", label: "Incident", icon: FileWarning, roles: ["teacher", "it_coordinator", "admin"] },
  { href: "/admin/users", label: "Users", icon: Users, roles: ["admin"] },
  { href: "/admin/schools", label: "Schools", icon: GraduationCap, roles: ["admin"] }
] satisfies { href: string; label: string; icon: LucideIcon; roles: Role[] }[];

export function AppShell({
  user,
  notifications,
  children
}: {
  user: UserProfile;
  notifications: NotificationItem[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const unread = useMemo(() => notifications.filter((item) => !item.read).length, [notifications]);

  return (
    <div className="min-h-screen lg:flex">
      <aside className="sticky top-0 z-30 border-b border-white/70 bg-white/88 px-4 py-3 backdrop-blur-2xl dark:border-white/10 dark:bg-learnit-ink/80 lg:h-screen lg:w-72 lg:border-b-0 lg:border-r lg:px-5 lg:py-6">
        <div className="flex items-center justify-between gap-3 lg:block">
          <Link href="/dashboard/admin" className="flex items-center gap-3">
            <div className="grid size-12 place-items-center rounded-lg bg-learnit-purple text-white shadow-lg shadow-learnit-purple/20">
              <ShieldCheck className="size-6" />
            </div>
            <div>
              <p className="text-lg font-black tracking-tight">Learnit Monitor</p>
              <p className="text-xs font-semibold uppercase text-learnit-orchid">Touch. Listen. Do. Learnit.</p>
            </div>
          </Link>
          <button
            aria-label="Toggle color mode"
            onClick={() => setDark((value) => !value)}
            className="grid size-11 place-items-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-white lg:hidden"
          >
            {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </button>
        </div>

        <nav className="mt-5 flex gap-2 overflow-x-auto pb-1 lg:mt-8 lg:grid lg:overflow-visible lg:pb-0">
          {nav.filter((item) => item.roles.includes(user.role)).map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex min-w-max items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition ${
                  active
                    ? "bg-learnit-purple text-white shadow-lg shadow-learnit-purple/20"
                    : "text-slate-600 hover:bg-white hover:text-learnit-purple dark:text-slate-300 dark:hover:bg-white/10"
                }`}
              >
                <Icon className="size-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 hidden rounded-lg border border-learnit-orchid/20 bg-gradient-to-br from-learnit-purple to-learnit-orchid p-4 text-white shadow-xl shadow-learnit-orchid/20 lg:block">
          <div className="flex items-center gap-3">
            <QrCode className="size-8" />
            <div>
              <p className="text-sm font-bold">Device Scanner Ready</p>
              <p className="text-xs text-white/78">Barcode and QR capture for tablet audits.</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 px-4 py-5 sm:px-6 lg:px-8 lg:py-8">
        <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase text-learnit-purple dark:text-learnit-orchid">{roleLabels[user.role]}</p>
            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">National tablet intelligence</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative grid size-12 place-items-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-white">
              <Bell className="size-5" />
              {unread > 0 ? (
                <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-learnit-gold text-[11px] font-black text-learnit-ink">
                  {unread}
                </span>
              ) : null}
            </button>
            <button
              aria-label="Toggle color mode"
              onClick={() => setDark((value) => !value)}
              className="hidden size-12 place-items-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-white lg:grid"
            >
              {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
            </button>
            <div className="hidden min-w-52 rounded-lg border border-slate-200 bg-white px-4 py-2 shadow-sm dark:border-white/10 dark:bg-white/10 sm:block">
              <p className="text-sm font-bold">{user.fullName}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
            </div>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
