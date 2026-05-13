export type Role = "teacher" | "it_coordinator" | "admin" | "viewer";

export type ReportStatus = "Open" | "In Progress" | "Resolved";

export type School = {
  id: string;
  name: string;
  parish: string;
  region: string;
  expectedWeeklyReports: number;
  assignedCoordinatorId?: string;
};

export type UserProfile = {
  id: string;
  email: string;
  fullName: string;
  role: Role;
  schoolIds: string[];
  avatar?: string;
};

export type ClassroomUsageLog = {
  id: string;
  email: string;
  school: string;
  date: string;
  teacherName: string;
  gradeClass: string;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  numberOfDevices: number;
  createdBy: string;
  createdAt: string;
};

export type DeviceAllocation = {
  id: string;
  email: string;
  school: string;
  totalTabletsAssigned: number;
  grade: string;
  dateIssued: string;
  issuedBy: string;
  conditionAtIssue: string;
  totalTabletsReturned: number;
  returnedBy: string;
  createdBy: string;
  createdAt: string;
};

export type DeviceIncident = {
  id: string;
  email: string;
  school: string;
  teacherName: string;
  date: string;
  deviceId: string;
  barcodeLast4: string;
  assignedTo: string;
  incidentType: string;
  description: string;
  locationClass: string;
  wasReported: "Yes" | "No";
  followUpNeeded: "Yes" | "No";
  reportedBy: string;
  approvedBy: string;
  status: ReportStatus;
  photoUrl?: string;
  createdBy: string;
  createdAt: string;
};

export type AuditLog = {
  id: string;
  actor: string;
  action: string;
  entity: string;
  createdAt: string;
};

export type NotificationItem = {
  id: string;
  title: string;
  body: string;
  level: "info" | "warning" | "urgent";
  createdAt: string;
  read: boolean;
};
