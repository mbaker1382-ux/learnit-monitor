create type public.user_role as enum ('teacher', 'it_coordinator', 'admin', 'viewer');
create type public.incident_status as enum ('Open', 'In Progress', 'Resolved');

create table public.schools (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  parish text not null,
  region text not null,
  expected_weekly_reports integer not null default 3,
  created_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  role public.user_role not null default 'teacher',
  school_ids uuid[] not null default '{}',
  created_at timestamptz not null default now()
);

create table public.classroom_usage_logs (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  school_id uuid references public.schools(id),
  school text not null,
  date date not null,
  teacher_name text not null,
  grade_class text not null,
  start_time time not null,
  end_time time not null,
  duration_minutes integer not null,
  number_of_devices integer not null check (number_of_devices > 0),
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.device_allocations (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  school_id uuid references public.schools(id),
  school text not null,
  total_tablets_assigned integer not null default 0,
  grade text not null,
  date_issued date not null,
  issued_by text not null,
  condition_at_issue text not null,
  total_tablets_returned integer not null default 0,
  returned_by text not null,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.device_incidents (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  school_id uuid references public.schools(id),
  school text not null,
  teacher_name text not null,
  date date not null,
  device_id text not null,
  barcode_last_4 text not null check (char_length(barcode_last_4) = 4),
  assigned_to text not null,
  incident_type text not null,
  description text not null,
  location_class text not null,
  was_reported text not null check (was_reported in ('Yes', 'No')),
  follow_up_needed text not null check (follow_up_needed in ('Yes', 'No')),
  reported_by text not null,
  approved_by text not null,
  status public.incident_status not null default 'Open',
  photo_url text,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  level text not null check (level in ('info', 'warning', 'urgent')),
  target_role public.user_role,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor uuid references public.profiles(id),
  action text not null,
  entity text not null,
  before jsonb,
  after jsonb,
  created_at timestamptz not null default now()
);

alter table public.schools enable row level security;
alter table public.profiles enable row level security;
alter table public.classroom_usage_logs enable row level security;
alter table public.device_allocations enable row level security;
alter table public.device_incidents enable row level security;
alter table public.notifications enable row level security;
alter table public.audit_logs enable row level security;

create or replace function public.current_role()
returns public.user_role
language sql
stable
as $$
  select role from public.profiles where id = auth.uid()
$$;

create policy "Admins manage all schools" on public.schools for all using (public.current_role() = 'admin');
create policy "Authenticated users read schools" on public.schools for select using (auth.role() = 'authenticated');

create policy "Users read own profile" on public.profiles for select using (id = auth.uid() or public.current_role() in ('admin', 'viewer'));
create policy "Admins manage profiles" on public.profiles for all using (public.current_role() = 'admin');

create policy "Teachers create usage" on public.classroom_usage_logs for insert with check (auth.uid() = created_by and public.current_role() in ('teacher', 'admin'));
create policy "Usage access by role" on public.classroom_usage_logs for select using (
  public.current_role() in ('admin', 'viewer')
  or created_by = auth.uid()
  or school_id in (select unnest(school_ids) from public.profiles where id = auth.uid())
);

create policy "Teachers create allocation" on public.device_allocations for insert with check (auth.uid() = created_by and public.current_role() in ('teacher', 'admin'));
create policy "Allocation access by role" on public.device_allocations for select using (
  public.current_role() in ('admin', 'viewer')
  or created_by = auth.uid()
  or school_id in (select unnest(school_ids) from public.profiles where id = auth.uid())
);

create policy "Teachers create incidents" on public.device_incidents for insert with check (auth.uid() = created_by and public.current_role() in ('teacher', 'admin'));
create policy "Incident access by role" on public.device_incidents for select using (
  public.current_role() in ('admin', 'viewer')
  or created_by = auth.uid()
  or school_id in (select unnest(school_ids) from public.profiles where id = auth.uid())
);
create policy "Coordinators update assigned incidents" on public.device_incidents for update using (
  public.current_role() = 'admin'
  or (public.current_role() = 'it_coordinator' and school_id in (select unnest(school_ids) from public.profiles where id = auth.uid()))
);

create policy "Notifications visible to role" on public.notifications for select using (
  target_role is null or target_role = public.current_role() or public.current_role() = 'admin'
);
create policy "Admins read audits" on public.audit_logs for select using (public.current_role() in ('admin', 'viewer'));

create index classroom_usage_school_date_idx on public.classroom_usage_logs (school_id, date desc);
create index device_incidents_school_status_idx on public.device_incidents (school_id, status);
create index device_allocations_school_date_idx on public.device_allocations (school_id, date_issued desc);

insert into storage.buckets (id, name, public)
values ('incident-photos', 'incident-photos', false)
on conflict (id) do nothing;

create policy "Incident photo upload by reporters"
on storage.objects for insert
with check (
  bucket_id = 'incident-photos'
  and auth.role() = 'authenticated'
  and public.current_role() in ('teacher', 'it_coordinator', 'admin')
);

create policy "Incident photo read by scoped users"
on storage.objects for select
using (
  bucket_id = 'incident-photos'
  and auth.role() = 'authenticated'
  and public.current_role() in ('it_coordinator', 'admin', 'viewer')
);
