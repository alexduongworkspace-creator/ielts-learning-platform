# IELTSFlow MVP

A Next.js + TypeScript + Tailwind MVP based on the supplied IELTS Learning Platform PRD.

## Included
- Marketing landing page and About Us
- Courses dropdown and course detail pages
- Listening / Reading / Writing / Speaking practice routes
- Sign up / login UI with optional Supabase Auth integration
- Student dashboard UI
- Subscription placeholder (payments intentionally excluded from MVP)
- Supabase PostgreSQL schema + RLS policies in `supabase/schema.sql`
- Mock content so the UI runs before a Supabase project is connected

## Run
1. `npm install`
2. Copy `.env.example` to `.env.local` and add Supabase values when ready.
3. `npm run dev`

Without Supabase environment variables, the app remains in demo mode; the UI is still navigable.

## Connect Supabase
Run `supabase/schema.sql` in the Supabase SQL editor. Then add the project URL and anon key to `.env.local`.

The schema follows the PRD entities: profiles, courses, course_modules, tutorials, tutorial_progress, subscriptions, course_enrolments, practice_sets, practice_questions and practice_attempts.
