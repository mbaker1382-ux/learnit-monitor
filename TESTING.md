# Testing Learnit Monitor

## Quick Smoke Test

This test checks that the project structure, routes, report schemas, role model, offline support, and Supabase security schema are present.

```powershell
node scripts/smoke-test.mjs
```

If Node is not on your path in this Codex workspace, use the bundled runtime:

```powershell
& "C:\Users\King Addi\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" scripts/smoke-test.mjs
```

## Full Local App Test

Install Node.js LTS from `https://nodejs.org`, then run:

```powershell
npm install
npm run typecheck
npm run lint
npm run build
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Manual Acceptance Checks

1. Open the national dashboard and confirm KPI cards, charts, notifications, audit activity, and export buttons display.
2. Open the school dashboard and confirm school-only usage, allocation, and incident summaries display.
3. Open the ministry dashboard and confirm it is dashboard-only, with executive analytics and no edit controls.
4. Submit a Classroom Usage Log and confirm duration auto-calculates from start and end time.
5. Submit a Device Allocation Register and confirm assigned and returned tablet counts accept numeric values.
6. Submit a Device Incident Report and confirm barcode last 4 digits, photo upload, follow-up, and status fields are present.
7. Enable Offline Mode on a report and submit it. Confirm the offline saved message appears.
8. Toggle dark/light mode and confirm all dashboards and forms remain readable.
9. Resize to mobile and tablet widths and confirm navigation, forms, charts, and tables remain usable.
10. Run the Supabase SQL schema in a test Supabase project and confirm row-level security policies are enabled.

## Supabase Integration Test

1. Create a Supabase project.
2. Run `supabase/schema.sql`.
3. Run `supabase/seed.sql`.
4. Add values to `.env.local` from `.env.example`.
5. Create test users for each role in Supabase Auth.
6. Add matching rows in `profiles`.
7. Confirm each role can only access the correct dashboards and data scope.
