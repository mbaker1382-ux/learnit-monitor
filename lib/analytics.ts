import { allocations, incidents, schoolDirectory, usageLogs } from "@/lib/mock-data";

export const participationBySchool = schoolDirectory.map((school) => {
  const usage = usageLogs.filter((item) => item.school === school.name).length;
  const incidentCount = incidents.filter((item) => item.school === school.name).length;
  const allocationCount = allocations.filter((item) => item.school === school.name).length;
  const reports = usage + incidentCount + allocationCount;

  return {
    school: school.name,
    region: school.region,
    reports,
    compliance: Math.min(100, Math.round((reports / school.expectedWeeklyReports) * 100)),
    incidents: incidentCount,
    usageMinutes: usageLogs
      .filter((item) => item.school === school.name)
      .reduce((total, item) => total + item.durationMinutes, 0)
  };
});

export const usageTrend = [
  { label: "Mon", minutes: 180, devices: 64 },
  { label: "Tue", minutes: 240, devices: 71 },
  { label: "Wed", minutes: 315, devices: 88 },
  { label: "Thu", minutes: 280, devices: 74 },
  { label: "Fri", minutes: 350, devices: 96 }
];

export const incidentStatus = [
  { name: "Open", value: incidents.filter((incident) => incident.status === "Open").length },
  { name: "In Progress", value: incidents.filter((incident) => incident.status === "In Progress").length },
  { name: "Resolved", value: incidents.filter((incident) => incident.status === "Resolved").length }
];

export const allocationMovement = schoolDirectory.map((school) => {
  const items = allocations.filter((item) => item.school === school.name);
  return {
    school: school.name.replace(" Primary", ""),
    assigned: items.reduce((total, item) => total + item.totalTabletsAssigned, 0),
    returned: items.reduce((total, item) => total + item.totalTabletsReturned, 0)
  };
});

export const nationalStats = {
  reports: usageLogs.length + allocations.length + incidents.length,
  schools: schoolDirectory.length,
  devicesActive: usageLogs.reduce((total, item) => total + item.numberOfDevices, 0),
  incidentRate: Math.round((incidents.length / Math.max(1, usageLogs.length + allocations.length)) * 100),
  compliance: Math.round(
    participationBySchool.reduce((total, item) => total + item.compliance, 0) /
      participationBySchool.length
  )
};
