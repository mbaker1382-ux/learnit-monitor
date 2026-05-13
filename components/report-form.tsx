"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Camera, Clock, Save, ScanLine, WifiOff } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useForm, type FieldValues, type UseFormRegister } from "react-hook-form";
import { toast } from "sonner";
import { enqueueOfflineReport } from "@/lib/offline";
import {
  allocationSchema,
  classroomUsageSchema,
  conditionOptions,
  grades,
  incidentSchema,
  incidentTypes,
  schools,
  yesNo
} from "@/lib/schemas";

type FormKind = "usage" | "allocation" | "incident";

const baseInput = "touch-target w-full border border-slate-200 bg-white/88 text-slate-900 outline-none transition focus:border-learnit-purple focus:ring-4 focus:ring-learnit-orchid/20 dark:border-white/10 dark:bg-white/10 dark:text-white";
const labelClass = "text-sm font-bold text-slate-700 dark:text-slate-200";
type ReportValues = FieldValues;

function Field({
  label,
  children,
  error
}: {
  label: string;
  children: React.ReactNode;
  error?: string;
}) {
  return (
    <label className="grid gap-2">
      <span className={labelClass}>{label}</span>
      {children}
      {error ? <span className="text-xs font-semibold text-red-600">{error}</span> : null}
    </label>
  );
}

function SelectField({
  label,
  options,
  register,
  name,
  error
}: {
  label: string;
  options: readonly string[];
  register: UseFormRegister<FieldValues>;
  name: string;
  error?: string;
}) {
  return (
    <Field label={label} error={error}>
      <select className={baseInput} {...register(name)}>
        <option value="">Select</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </Field>
  );
}

function minutesBetween(start?: string, end?: string) {
  if (!start || !end) return 0;
  const [startH, startM] = start.split(":").map(Number);
  const [endH, endM] = end.split(":").map(Number);
  const startTotal = startH * 60 + startM;
  const endTotal = endH * 60 + endM;
  return Math.max(0, endTotal - startTotal);
}

export function ReportForm({ kind }: { kind: FormKind }) {
  const schema = kind === "usage" ? classroomUsageSchema : kind === "allocation" ? allocationSchema : incidentSchema;
  const form = useForm<ReportValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "teacher@learnit.monitor",
      status: "Open",
      wasReported: "Yes",
      followUpNeeded: "Yes"
    }
  });
  const [offline, setOffline] = useState(false);
  const start = form.watch("startTime") as string | undefined;
  const end = form.watch("endTime") as string | undefined;
  const duration = useMemo(() => minutesBetween(start, end), [start, end]);

  useEffect(() => {
    if (kind === "usage") {
      form.setValue("durationMinutes", duration);
    }
  }, [duration, form, kind]);

  const title = {
    usage: "Classroom Usage Log",
    allocation: "Device Allocation Register",
    incident: "Device Incident Report"
  }[kind];

  const description = {
    usage: "Capture class session time, grade, and tablets used.",
    allocation: "Track tablets issued from and returned to the security cabinet.",
    incident: "Report device issues with status tracking and photo support."
  }[kind];

  function submit(values: ReportValues) {
    const payload = {
      id: crypto.randomUUID(),
      type: kind,
      payload: values,
      createdAt: new Date().toISOString()
    } as const;

    if (offline || !navigator.onLine) {
      enqueueOfflineReport(payload);
      toast.info("Saved offline. It will sync when the tablet reconnects.");
      form.reset();
      return;
    }

    toast.success(`${title} submitted to Learnit Team.`);
    form.reset();
  }

  const errors = form.formState.errors as Record<string, { message?: string }>;

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel rounded-lg p-5"
    >
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-learnit-purple dark:text-learnit-orchid">Official report</p>
          <h2 className="text-2xl font-black tracking-tight">{title}</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{description}</p>
        </div>
        <button
          type="button"
          onClick={() => setOffline((value) => !value)}
          className={`touch-target flex items-center justify-center gap-2 text-sm font-bold ${
            offline ? "bg-learnit-ink text-white" : "border border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-white"
          }`}
        >
          <WifiOff className="size-4" />
          Offline Mode
        </button>
      </div>

      <form onSubmit={form.handleSubmit(submit)} className="grid gap-5">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <Field label="Email" error={errors.email?.message}>
            <input className={baseInput} type="email" {...form.register("email")} />
          </Field>
          <SelectField label="School" options={schools} register={form.register as UseFormRegister<FieldValues>} name="school" error={errors.school?.message} />
          {kind !== "allocation" ? (
            <Field label="Teacher Name" error={errors.teacherName?.message}>
              <input className={baseInput} {...form.register("teacherName")} />
            </Field>
          ) : null}
          {kind === "usage" ? (
            <>
              <Field label="Date" error={errors.date?.message}>
                <input className={baseInput} type="date" {...form.register("date")} />
              </Field>
              <SelectField label="Grade/Class" options={grades} register={form.register as UseFormRegister<FieldValues>} name="gradeClass" error={errors.gradeClass?.message} />
              <Field label="Start Time" error={errors.startTime?.message}>
                <input className={baseInput} type="time" {...form.register("startTime")} />
              </Field>
              <Field label="End Time" error={errors.endTime?.message}>
                <input className={baseInput} type="time" {...form.register("endTime")} />
              </Field>
              <Field label="Duration (Minutes)" error={errors.durationMinutes?.message}>
                <div className="touch-target flex items-center gap-2 border border-slate-200 bg-white/88 font-black dark:border-white/10 dark:bg-white/10">
                  <Clock className="size-4 text-learnit-purple" />
                  {duration}
                </div>
              </Field>
              <Field label="Number of Devices" error={errors.numberOfDevices?.message}>
                <input className={baseInput} type="number" min="1" {...form.register("numberOfDevices")} />
              </Field>
            </>
          ) : null}

          {kind === "allocation" ? (
            <>
              <Field label="Total Tablets Assigned to The Class From the Security Cabinet" error={errors.totalTabletsAssigned?.message}>
                <input className={baseInput} type="number" min="0" {...form.register("totalTabletsAssigned")} />
              </Field>
              <SelectField label="Grade" options={grades} register={form.register as UseFormRegister<FieldValues>} name="grade" error={errors.grade?.message} />
              <Field label="Date Issued" error={errors.dateIssued?.message}>
                <input className={baseInput} type="date" {...form.register("dateIssued")} />
              </Field>
              <Field label="Issued By" error={errors.issuedBy?.message}>
                <input className={baseInput} {...form.register("issuedBy")} />
              </Field>
              <SelectField label="Condition at Issue" options={conditionOptions} register={form.register as UseFormRegister<FieldValues>} name="conditionAtIssue" error={errors.conditionAtIssue?.message} />
              <Field label="Total Tablets Returned To The Security Cabinet" error={errors.totalTabletsReturned?.message}>
                <input className={baseInput} type="number" min="0" {...form.register("totalTabletsReturned")} />
              </Field>
              <Field label="Returned By" error={errors.returnedBy?.message}>
                <input className={baseInput} {...form.register("returnedBy")} />
              </Field>
            </>
          ) : null}

          {kind === "incident" ? (
            <>
              <Field label="Date" error={errors.date?.message}>
                <input className={baseInput} type="date" {...form.register("date")} />
              </Field>
              <Field label="Device ID" error={errors.deviceId?.message}>
                <div className="flex gap-2">
                  <input className={baseInput} {...form.register("deviceId")} />
                  <button type="button" aria-label="Scan device" className="grid size-12 place-items-center rounded-lg bg-learnit-purple text-white">
                    <ScanLine className="size-5" />
                  </button>
                </div>
              </Field>
              <Field label="Last 4 Digits Of the Barcode" error={errors.barcodeLast4?.message}>
                <input className={baseInput} inputMode="numeric" maxLength={4} {...form.register("barcodeLast4")} />
              </Field>
              <Field label="Assigned To" error={errors.assignedTo?.message}>
                <input className={baseInput} {...form.register("assignedTo")} />
              </Field>
              <SelectField label="Incident Type" options={incidentTypes} register={form.register as UseFormRegister<FieldValues>} name="incidentType" error={errors.incidentType?.message} />
              <Field label="Location/Class" error={errors.locationClass?.message}>
                <input className={baseInput} {...form.register("locationClass")} />
              </Field>
              <SelectField label="Was the incident reported?" options={yesNo} register={form.register as UseFormRegister<FieldValues>} name="wasReported" error={errors.wasReported?.message} />
              <SelectField label="Follow-Up Needed" options={yesNo} register={form.register as UseFormRegister<FieldValues>} name="followUpNeeded" error={errors.followUpNeeded?.message} />
              <Field label="Reported By" error={errors.reportedBy?.message}>
                <input className={baseInput} {...form.register("reportedBy")} />
              </Field>
              <Field label="Approved By" error={errors.approvedBy?.message}>
                <input className={baseInput} {...form.register("approvedBy")} />
              </Field>
              <Field label="Description of Incident" error={errors.description?.message}>
                <textarea className={`${baseInput} min-h-32 md:col-span-2`} {...form.register("description")} />
              </Field>
              <Field label="Photo Upload">
                <div className="touch-target flex items-center gap-3 border border-dashed border-learnit-orchid bg-white/70 dark:border-white/20 dark:bg-white/10">
                  <Camera className="size-5 text-learnit-purple" />
                  <input className="w-full text-sm" type="file" accept="image/*" capture="environment" />
                </div>
              </Field>
            </>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-200 pt-5 dark:border-white/10 sm:flex-row sm:justify-end">
          <button type="submit" className="touch-target flex items-center justify-center gap-2 bg-learnit-purple font-black text-white shadow-lg shadow-learnit-purple/20">
            <Save className="size-5" />
            Submit Report
          </button>
        </div>
      </form>
    </motion.section>
  );
}
