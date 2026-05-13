import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

const requiredFiles = [
  "package.json",
  "app/layout.tsx",
  "app/dashboard/admin/page.tsx",
  "app/dashboard/school/page.tsx",
  "app/dashboard/ministry/page.tsx",
  "app/reports/usage/page.tsx",
  "app/reports/allocation/page.tsx",
  "app/reports/incident/page.tsx",
  "components/app-shell.tsx",
  "components/report-form.tsx",
  "components/dashboard-panels.tsx",
  "lib/schemas.ts",
  "lib/roles.ts",
  "lib/offline.ts",
  "supabase/schema.sql",
  "supabase/seed.sql",
  "public/manifest.json",
  "public/sw.js"
];

const requiredRoutes = [
  "/api/reports/usage",
  "/api/reports/allocation",
  "/api/reports/incident",
  "/api/incidents/[id]/status"
];

function read(file) {
  return fs.readFileSync(path.join(root, file), "utf8");
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

const missing = requiredFiles.filter((file) => !fs.existsSync(path.join(root, file)));
assert(missing.length === 0, `Missing required files:\n${missing.join("\n")}`);

JSON.parse(read("package.json"));
JSON.parse(read("tsconfig.json"));
JSON.parse(read("public/manifest.json"));

const schemas = read("lib/schemas.ts");
[
  "classroomUsageSchema",
  "allocationSchema",
  "incidentSchema",
  "durationMinutes",
  "barcodeLast4",
  "followUpNeeded"
].forEach((token) => assert(schemas.includes(token), `Schema contract missing ${token}`));

const roles = read("lib/roles.ts");
["teacher", "it_coordinator", "admin", "viewer"].forEach((role) =>
  assert(roles.includes(role), `Role architecture missing ${role}`)
);

const sql = read("supabase/schema.sql");
[
  "enable row level security",
  "classroom_usage_logs",
  "device_allocations",
  "device_incidents",
  "incident-photos",
  "Coordinators update assigned incidents"
].forEach((token) => assert(sql.includes(token), `Database schema missing ${token}`));

requiredRoutes.forEach((route) => {
  const routeFile = `app${route}/route.ts`.replace("[id]", "[id]");
  assert(fs.existsSync(path.join(root, routeFile)), `API route missing ${route}`);
});

const reportForm = read("components/report-form.tsx");
[
  "Offline Mode",
  "Photo Upload",
  "Duration (Minutes)",
  "Total Tablets Assigned to The Class From the Security Cabinet",
  "Was the incident reported?"
].forEach((label) => assert(reportForm.includes(label), `Report form missing "${label}"`));

console.log("Learnit Monitor smoke test passed.");
console.log(`Checked ${requiredFiles.length} files, ${requiredRoutes.length} API routes, schemas, roles, and Supabase policies.`);
