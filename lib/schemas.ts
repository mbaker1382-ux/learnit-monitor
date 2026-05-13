import { z } from "zod";

export const schools = [
  "May Pen Primary",
  "George Lamming Primary",
  "Vieux Fort Primary",
  "St. John's Primary",
  "Roseau Mixed School",
  "Kingstown Government School"
] as const;

export const grades = [
  "Kindergarten",
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6"
] as const;

export const incidentTypes = [
  "Damaged screen",
  "Charging issue",
  "Missing device",
  "Software issue",
  "Connectivity issue",
  "Accessory issue",
  "Other"
] as const;

export const conditionOptions = ["Excellent", "Good", "Fair", "Needs Repair"] as const;

export const yesNo = ["Yes", "No"] as const;

const email = z.string().email("Enter a valid email address.");
const requiredText = z.string().min(1, "This field is required.");

export const classroomUsageSchema = z.object({
  email,
  school: z.enum(schools),
  date: requiredText,
  teacherName: requiredText,
  gradeClass: z.enum(grades),
  startTime: requiredText,
  endTime: requiredText,
  durationMinutes: z.coerce.number().min(0),
  numberOfDevices: z.coerce.number().int().min(1)
});

export const allocationSchema = z.object({
  email,
  school: z.enum(schools),
  totalTabletsAssigned: z.coerce.number().int().min(0),
  grade: z.enum(grades),
  dateIssued: requiredText,
  issuedBy: requiredText,
  conditionAtIssue: z.enum(conditionOptions),
  totalTabletsReturned: z.coerce.number().int().min(0),
  returnedBy: requiredText
});

export const incidentSchema = z.object({
  email,
  school: z.enum(schools),
  teacherName: requiredText,
  date: requiredText,
  deviceId: requiredText,
  barcodeLast4: z.string().min(4).max(4),
  assignedTo: requiredText,
  incidentType: z.enum(incidentTypes),
  description: z.string().min(10, "Please add a clear incident description."),
  locationClass: requiredText,
  wasReported: z.enum(yesNo),
  followUpNeeded: z.enum(yesNo),
  reportedBy: requiredText,
  approvedBy: requiredText,
  status: z.enum(["Open", "In Progress", "Resolved"]).default("Open"),
  photoUrl: z.string().optional()
});

export type ClassroomUsageInput = z.infer<typeof classroomUsageSchema>;
export type AllocationInput = z.infer<typeof allocationSchema>;
export type IncidentInput = z.infer<typeof incidentSchema>;
