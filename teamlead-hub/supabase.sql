-- Enable extensions
create extension if not exists pgcrypto;

-- USERS are managed by Supabase Auth

-- Tasks table
create table if not exists public.tasks (
	id uuid primary key default gen_random_uuid(),
	user_id uuid not null default auth.uid(),
	title text not null,
	priority text not null check (priority in ('High','Medium','Low')),
	category text not null check (category in ('Release','Prod Issue','Daily Activity','Meeting')),
	due_date date,
	status text not null default 'Open',
	is_completed boolean not null default false,
	is_pinned boolean not null default false,
	created_at timestamptz not null default now()
);

-- Notes table
create table if not exists public.notes (
	id uuid primary key default gen_random_uuid(),
	user_id uuid not null default auth.uid(),
	title text not null,
	content text not null default '', -- HTML from rich text editor
	tags text[] not null default array[]::text[],
	is_pinned boolean not null default false,
	updated_at timestamptz not null default now()
);

-- Release logs table
create table if not exists public.release_logs (
	id uuid primary key default gen_random_uuid(),
	user_id uuid not null default auth.uid(),
	timestamp timestamptz not null default now(),
	description text not null,
	resolution_steps text not null default '',
	severity text not null check (severity in ('Critical','High','Medium','Low'))
);

-- RLS
alter table public.tasks enable row level security;
alter table public.notes enable row level security;
alter table public.release_logs enable row level security;

-- Policies: users can manage their own rows
create policy if not exists "tasks select own" on public.tasks for select using (auth.uid() = user_id);
create policy if not exists "tasks modify own" on public.tasks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy if not exists "notes select own" on public.notes for select using (auth.uid() = user_id);
create policy if not exists "notes modify own" on public.notes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy if not exists "rl select own" on public.release_logs for select using (auth.uid() = user_id);
create policy if not exists "rl modify own" on public.release_logs for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Triggers to update notes.updated_at
create or replace function public.set_updated_at()
returns trigger as $$
begin
	new.updated_at = now();
	return new;
end;
$$ language plpgsql security definer;

drop trigger if exists notes_set_updated_at on public.notes;
create trigger notes_set_updated_at
	before update on public.notes
	for each row execute procedure public.set_updated_at();

-- Seed data (optional): run after authenticating as a user
-- Example inserts; user_id defaults to auth.uid()
insert into public.tasks (title, priority, category, due_date, status, is_pinned)
values
	('Prepare sprint planning deck', 'High', 'Meeting', current_date, 'Open', true),
	('Review PRs for release 1.2.3', 'Medium', 'Release', current_date + 1, 'In Progress', false),
	('Investigate 500 errors on /api/orders', 'High', 'Prod Issue', current_date, 'Open', true);

insert into public.notes (title, content, tags, is_pinned)
values
	('One-on-one with Alex', '<p>Discuss performance goals and blockers.</p>', array['1:1','people'], true),
	('Incident 2025-08-15', '<p>Service outage due to DB connection pool exhaustion.</p>', array['incident','db'], false);

insert into public.release_logs (description, resolution_steps, severity)
values
	('Checkout failures for EU region', 'Rolled back to previous version. Increased connection pool size.', 'High');