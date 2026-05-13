"use client";

import { FileDown, FileSpreadsheet, Printer } from "lucide-react";
import { allocations, incidents, usageLogs } from "@/lib/mock-data";
import { downloadCsv, downloadExcel } from "@/lib/export";

export function ExportActions() {
  const rows = [
    ...usageLogs.map((item) => ({ type: "Classroom Usage", school: item.school, date: item.date, owner: item.teacherName })),
    ...allocations.map((item) => ({ type: "Allocation", school: item.school, date: item.dateIssued, owner: item.issuedBy })),
    ...incidents.map((item) => ({ type: "Incident", school: item.school, date: item.date, owner: item.reportedBy, status: item.status }))
  ];

  return (
    <div className="flex flex-wrap gap-2">
      <button onClick={() => downloadCsv("learnit-monitor-reports.csv", rows)} className="touch-target bg-learnit-purple text-sm font-bold text-white">
        <FileDown className="mr-2 inline size-4" />
        CSV
      </button>
      <button
        onClick={() => downloadExcel("learnit-monitor-reports.xlsx", { Usage: usageLogs, Allocations: allocations, Incidents: incidents })}
        className="touch-target border border-slate-200 bg-white text-sm font-bold text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-white"
      >
        <FileSpreadsheet className="mr-2 inline size-4" />
        Excel
      </button>
      <button
        onClick={() => window.print()}
        className="touch-target border border-slate-200 bg-white text-sm font-bold text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-white"
      >
        <Printer className="mr-2 inline size-4" />
        PDF
      </button>
    </div>
  );
}
