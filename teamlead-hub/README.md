# TeamLead Hub

A Next.js 14 app for team leads to track tasks, production issues, meeting notes, and releases. Built with TypeScript, TailwindCSS, and Supabase.

## Features
- Authentication with Supabase (email + password)
- Dashboard: today's tasks, active prod issues, upcoming meetings
- Task Manager: CRUD, priority, category, due date, status, pinning
- Notes: rich text editor, tags, search, autosave, export to PDF/text
- Release Support Log: timestamped issues, resolution steps, severity
- Global search and filters (keyword, tag, date range)
- Responsive UI with sidebar navigation
- Supabase SQL schema with seed data

## Getting Started
1. Clone and install
```bash
npm install
```
2. Configure env
```bash
cp .env.local.example .env.local
# Fill NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
```
3. Tailwind is preconfigured in `src/app/globals.css` and `tailwind.config.ts`.
4. Run the app
```bash
npm run dev
```
5. Create the database in Supabase using `supabase.sql`.

## Notes
- All data is scoped by `user_id` with RLS policies.
- If you change table names/columns, update the types in `src/lib/types.ts`.