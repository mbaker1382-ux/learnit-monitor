# Learnit Monitor

Production-ready tablet and mobile reporting application for the Learnit TLDL Teachnology ecosystem.

Learnit Monitor supports national education oversight for classroom usage, tablet allocation, and device incident reporting across Caribbean primary schools. The product language and interaction model are based on Learnit's "Touch, Listen, Do, Learnit" methodology, tablet-first classrooms, offline learning context, and purple Learnit brand identity.

## Architecture

```txt
app/
  dashboard/admin       National Learnit Team command center
  dashboard/school      Teacher and IT coordinator school dashboard
  dashboard/ministry    Ministry and sponsor read-only executive dashboard
  reports/usage         Official Classroom Usage Log
  reports/allocation    Official Device Allocation Register
  reports/incident      Official Device Incident Report
  admin/users           Role and access management
  admin/schools         School network management
  api/                  Report and incident status endpoints
components/             Tablet-first UI shell, KPI cards, charts, forms
lib/                    Roles, schemas, Supabase clients, exports, offline sync
public/                 PWA manifest and service worker
supabase/               Database schema, policies, seed data
```

## Database Schema

The Supabase schema in `supabase/schema.sql` includes:

- `profiles` with `teacher`, `it_coordinator`, `admin`, and `viewer` roles
- `schools` with parish, region, and reporting targets
- `classroom_usage_logs`
- `device_allocations`
- `device_incidents`
- `notifications`
- `audit_logs`

Row-level security enforces:

- Teachers can submit reports and view their own reports.
- IT Coordinators can view assigned schools and update assigned incident statuses.
- Learnit Admins can manage national data.
- Ministry and Sponsor viewers can read dashboard analytics without editing.

## Official Form Contract

The app implements the fields supplied for the three official Google Forms:

- Classroom Usage Log
- Device Allocation Register
- Device Incident Report

Required validation is handled through Zod schemas in `lib/schemas.ts`. Date, time, select, numeric, file upload, and yes/no inputs preserve the supplied form intent. Classroom duration is calculated automatically from start and end time.

## Authentication Flow

1. User signs in through Supabase Auth.
2. The authenticated user is matched to `profiles`.
3. `profiles.role` determines the dashboard home, visible navigation, data scope, and API permissions.
4. Supabase RLS protects reads and writes at the database level.
5. Middleware redirects the root route to the national dashboard for local preview.

## Dashboard Architecture

- Admin dashboard: national KPIs, reports by school, device health, allocation movement, compliance, live notifications, audit activity, export entry points.
- School dashboard: school-only usage history, allocation tracking, incident status, return summaries.
- Ministry dashboard: read-only national participation, reporting trends, device health, and executive visuals.

## Backend Logic

API routes in `app/api` provide:

- `POST /api/reports/usage`
- `POST /api/reports/allocation`
- `POST /api/reports/incident`
- `PATCH /api/incidents/:id/status`

When Supabase environment variables are not configured, the app runs in local mock mode with seed data.

## Offline Sync

`lib/offline.ts` stores offline submissions in local storage when a tablet is offline or Offline Mode is enabled. A production deployment can call `syncOfflineQueue` after network restoration to replay queued report submissions to the API.

## Exports

`lib/export.ts` supports CSV and Excel generation. The UI includes export actions ready to connect to filtered dashboard datasets. PDF export can be added through server-side report rendering or a browser print workflow.

## Deployment

1. Create a Supabase project.
2. Run `supabase/schema.sql`, then `supabase/seed.sql`.
3. Create a private storage bucket for incident photos.
4. Copy `.env.example` to `.env.local` and fill in Supabase values.
5. Install dependencies with `npm install`.
6. Run locally with `npm run dev`.
7. Deploy to Vercel and add the same environment variables.

## Current Build Notes

The app is intentionally tablet-first, responsive, PWA-ready, and uses:

- Next.js App Router
- React
- Tailwind CSS
- Framer Motion
- Recharts
- Supabase-ready auth and database access
- Zod validation
- Offline queue support
- Dark and light mode
