import type { LucideIcon } from "lucide-react";

export function KpiCard({
  label,
  value,
  detail,
  icon: Icon,
  tone = "purple"
}: {
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
  tone?: "purple" | "mint" | "sky" | "gold";
}) {
  const tones = {
    purple: "from-learnit-purple to-learnit-orchid",
    mint: "from-learnit-mint to-emerald-400",
    sky: "from-learnit-sky to-cyan-400",
    gold: "from-learnit-gold to-amber-300"
  };

  return (
    <section className="glass-panel rounded-lg p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-2 text-3xl font-black tracking-tight">{value}</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{detail}</p>
        </div>
        <div className={`grid size-12 place-items-center rounded-lg bg-gradient-to-br ${tones[tone]} text-white shadow-lg`}>
          <Icon className="size-6" />
        </div>
      </div>
    </section>
  );
}
