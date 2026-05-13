import type {
  AuditLog,
  ClassroomUsageLog,
  DeviceAllocation,
  DeviceIncident,
  NotificationItem,
  School,
  UserProfile
} from "@/lib/types";

export const currentUser: UserProfile = {
  id: "usr-admin",
  email: "admin@learnit.monitor",
  fullName: "Alicia Grant",
  role: "admin",
  schoolIds: ["may-pen-primary", "george-lamming-primary", "vieux-fort-primary"]
};

export const users: UserProfile[] = [
  currentUser,
  {
    id: "usr-teacher-1",
    email: "teacher@maypen.edu",
    fullName: "Marcia Robinson",
    role: "teacher",
    schoolIds: ["may-pen-primary"]
  },
  {
    id: "usr-it-1",
    email: "it.central@learnit.monitor",
    fullName: "Dwayne Clarke",
    role: "it_coordinator",
    schoolIds: ["may-pen-primary", "kingstown-government"]
  },
  {
    id: "usr-viewer-1",
    email: "viewer@moe.gov",
    fullName: "Hon. Camille Baptiste",
    role: "viewer",
    schoolIds: []
  }
];

export const schoolDirectory: School[] = [
  { id: "may-pen-primary", name: "May Pen Primary", parish: "Clarendon", region: "Jamaica", expectedWeeklyReports: 5 },
  { id: "george-lamming-primary", name: "George Lamming Primary", parish: "Christ Church", region: "Barbados", expectedWeeklyReports: 4 },
  { id: "vieux-fort-primary", name: "Vieux Fort Primary", parish: "Vieux Fort", region: "Saint Lucia", expectedWeeklyReports: 4 },
  { id: "st-johns-primary", name: "St. John's Primary", parish: "St. John", region: "Antigua", expectedWeeklyReports: 3 },
  { id: "roseau-mixed", name: "Roseau Mixed School", parish: "St. George", region: "Dominica", expectedWeeklyReports: 3 },
  { id: "kingstown-government", name: "Kingstown Government School", parish: "St. George", region: "St. Vincent", expectedWeeklyReports: 4 }
];

export const usageLogs: ClassroomUsageLog[] = [
  {
    id: "use-001",
    email: "teacher@maypen.edu",
    school: "May Pen Primary",
    date: "2026-05-06",
    teacherName: "Marcia Robinson",
    gradeClass: "Grade 3",
    startTime: "09:00",
    endTime: "10:15",
    durationMinutes: 75,
    numberOfDevices: 28,
    createdBy: "usr-teacher-1",
    createdAt: "2026-05-06T14:20:00.000Z"
  },
  {
    id: "use-002",
    email: "david@vieuxfort.edu",
    school: "Vieux Fort Primary",
    date: "2026-05-07",
    teacherName: "David Etienne",
    gradeClass: "Grade 5",
    startTime: "11:00",
    endTime: "12:00",
    durationMinutes: 60,
    numberOfDevices: 22,
    createdBy: "usr-teacher-2",
    createdAt: "2026-05-07T16:12:00.000Z"
  },
  {
    id: "use-003",
    email: "camille@barbados.edu",
    school: "George Lamming Primary",
    date: "2026-05-08",
    teacherName: "Camille Best",
    gradeClass: "Grade 2",
    startTime: "08:30",
    endTime: "09:45",
    durationMinutes: 75,
    numberOfDevices: 24,
    createdBy: "usr-teacher-3",
    createdAt: "2026-05-08T13:30:00.000Z"
  }
];

export const allocations: DeviceAllocation[] = [
  {
    id: "alc-001",
    email: "teacher@maypen.edu",
    school: "May Pen Primary",
    totalTabletsAssigned: 30,
    grade: "Grade 3",
    dateIssued: "2026-05-06",
    issuedBy: "Security Cabinet A",
    conditionAtIssue: "Good",
    totalTabletsReturned: 30,
    returnedBy: "Marcia Robinson",
    createdBy: "usr-teacher-1",
    createdAt: "2026-05-06T17:20:00.000Z"
  },
  {
    id: "alc-002",
    email: "it.central@learnit.monitor",
    school: "Kingstown Government School",
    totalTabletsAssigned: 26,
    grade: "Grade 4",
    dateIssued: "2026-05-09",
    issuedBy: "IT Coordinator",
    conditionAtIssue: "Excellent",
    totalTabletsReturned: 25,
    returnedBy: "Grade 4 Lead",
    createdBy: "usr-it-1",
    createdAt: "2026-05-09T18:05:00.000Z"
  }
];

export const incidents: DeviceIncident[] = [
  {
    id: "inc-001",
    email: "teacher@maypen.edu",
    school: "May Pen Primary",
    teacherName: "Marcia Robinson",
    date: "2026-05-06",
    deviceId: "LRN-JM-0231",
    barcodeLast4: "8821",
    assignedTo: "Grade 3",
    incidentType: "Damaged screen",
    description: "Tablet screen cracked after being returned from group activity.",
    locationClass: "Grade 3 Blue",
    wasReported: "Yes",
    followUpNeeded: "Yes",
    reportedBy: "Marcia Robinson",
    approvedBy: "Dwayne Clarke",
    status: "In Progress",
    createdBy: "usr-teacher-1",
    createdAt: "2026-05-06T18:20:00.000Z"
  },
  {
    id: "inc-002",
    email: "teacher@vieuxfort.edu",
    school: "Vieux Fort Primary",
    teacherName: "David Etienne",
    date: "2026-05-07",
    deviceId: "LRN-LC-1044",
    barcodeLast4: "1044",
    assignedTo: "Grade 5",
    incidentType: "Charging issue",
    description: "Device does not hold charge beyond ten minutes.",
    locationClass: "Grade 5 Lab",
    wasReported: "Yes",
    followUpNeeded: "Yes",
    reportedBy: "David Etienne",
    approvedBy: "IT Desk",
    status: "Open",
    createdBy: "usr-teacher-2",
    createdAt: "2026-05-07T17:12:00.000Z"
  }
];

export const auditLogs: AuditLog[] = [
  { id: "aud-001", actor: "Marcia Robinson", action: "submitted classroom usage log", entity: "May Pen Primary", createdAt: "2026-05-06T14:20:00.000Z" },
  { id: "aud-002", actor: "Dwayne Clarke", action: "updated incident status", entity: "LRN-JM-0231", createdAt: "2026-05-07T09:30:00.000Z" },
  { id: "aud-003", actor: "Alicia Grant", action: "exported national report pack", entity: "Learnit Monitor", createdAt: "2026-05-10T11:05:00.000Z" }
];

export const notifications: NotificationItem[] = [
  { id: "not-001", title: "Urgent incident", body: "Damaged screen reported at May Pen Primary.", level: "urgent", createdAt: "2026-05-06T18:21:00.000Z", read: false },
  { id: "not-002", title: "Allocation variance", body: "Kingstown returned 25 of 26 tablets.", level: "warning", createdAt: "2026-05-09T18:06:00.000Z", read: false },
  { id: "not-003", title: "Weekly compliance", body: "Four schools are above their reporting target.", level: "info", createdAt: "2026-05-10T10:00:00.000Z", read: true }
];
