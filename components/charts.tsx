"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const colors = ["#9A1E8D", "#CE55BE", "#22C8A8", "#4F9EFF", "#F7B731"];

export function UsageTrendChart({ data }: { data: { label: string; minutes: number; devices: number }[] }) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="usageGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#CE55BE" stopOpacity={0.55} />
              <stop offset="100%" stopColor="#CE55BE" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e9ddea" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} />
          <Tooltip />
          <Area type="monotone" dataKey="minutes" stroke="#9A1E8D" strokeWidth={3} fill="url(#usageGradient)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ParticipationChart({ data }: { data: { school: string; compliance: number }[] }) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e9ddea" />
          <XAxis dataKey="school" tickLine={false} axisLine={false} tick={{ fontSize: 11 }} />
          <YAxis tickLine={false} axisLine={false} />
          <Tooltip />
          <Bar dataKey="compliance" radius={[8, 8, 0, 0]}>
            {data.map((_, index) => (
              <Cell key={index} fill={colors[index % colors.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function IncidentStatusChart({ data }: { data: { name: string; value: number }[] }) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={58} outerRadius={92} paddingAngle={5}>
            {data.map((_, index) => (
              <Cell key={index} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function AllocationChart({ data }: { data: { school: string; assigned: number; returned: number }[] }) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e9ddea" />
          <XAxis dataKey="school" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} />
          <Tooltip />
          <Bar dataKey="assigned" fill="#9A1E8D" radius={[8, 8, 0, 0]} />
          <Bar dataKey="returned" fill="#22C8A8" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
