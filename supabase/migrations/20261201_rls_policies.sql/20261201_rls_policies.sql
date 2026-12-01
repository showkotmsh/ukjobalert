-- UKJobAlert RLS policies (2026-12-01, security review H1)
-- IMPORTANT: committing this file does NOT apply it. Apply it in the
-- Supabase dashboard (SQL Editor) or via the Supabase CLI, then verify
-- every table below exists with the column names used here. Until it is
-- applied, the app still relies on server-side ownership checks.
-- Until then, do NOT expose the anon/service keys to the browser beyond
-- what the app already does.

-- ============ jobs ============
-- Anonymous visitors may read only published jobs. Owners (employers)
-- manage their own jobs. No other authenticated user may read/write them.
alter table public.jobs enable row level security;
drop policy if exists "jobs_public_read" on public.jobs;
create policy "jobs_public_read" on public.jobs
 for select to anon, authenticated
 using (status = 'published');
drop policy if exists "jobs_owner_all" on public.jobs;
create policy "jobs_owner_all" on public.jobs
 for all to authenticated
 using (employer_id = auth.uid())
 with check (employer_id = auth.uid());

-- ============ employer_verifications ============
-- Only the owning employer may read/write their own verification record.
-- Admin review is done with the service-role key on the server, which
-- bypasses RLS.
alter table public.employer_verifications enable row level security;
drop policy if exists "employer_verifications_owner" on public.employer_verifications;
create policy "employer_verifications_owner" on public.employer_verifications
 for all to authenticated
 using (user_id = auth.uid())
 with check (user_id = auth.uid());

-- ============ job_applications ============
-- A candidate sees only their own applications; the employer of the job
-- sees applications to their jobs. No one else may read them.
alter table public.job_applications enable row level security;
drop policy if exists "job_applications_candidate" on public.job_applications;
create policy "job_applications_candidate" on public.job_applications
 for select to authenticated
 using (candidate_id = auth.uid());
drop policy if exists "job_applications_employer" on public.job_applications;
create policy "job_applications_employer" on public.job_applications
 for select to authenticated
 using (exists (select 1 from public.jobs j where j.id = job_applications.job_id and j.employer_id = auth.uid()));
drop policy if exists "job_applications_insert" on public.job_applications;
create policy "job_applications_insert" on public.job_applications
 for insert to authenticated
 with check (candidate_id = auth.uid());

-- ============ job_conversations ============
-- Only the employer and the candidate of a conversation may see it.
alter table public.job_conversations enable row level security;
drop policy if exists "job_conversations_members" on public.job_conversations;
create policy "job_conversations_members" on public.job_conversations
 for all to authenticated
 using (employer_id = auth.uid() or candidate_id = auth.uid())
 with check (employer_id = auth.uid() or candidate_id = auth.uid());

-- ============ job_messages ============
-- Only members of the conversation may read or send its messages, and a
-- sender may only send as themselves.
alter table public.job_messages enable row level security;
drop policy if exists "job_messages_members_read" on public.job_messages;
create policy "job_messages_members_read" on public.job_messages
 for select to authenticated
 using (exists (select 1 from public.job_conversations c where c.id = job_messages.conversation_id and (c.employer_id = auth.uid() or c.candidate_id = auth.uid())));
drop policy if exists "job_messages_members_insert" on public.job_messages;
create policy "job_messages_members_insert" on public.job_messages
 for insert to authenticated
 with check (sender_id = auth.uid() and exists (select 1 from public.job_conversations c where c.id = job_messages.conversation_id and (c.employer_id = auth.uid() or c.candidate_id = auth.uid())));

-- ============ employer_shortlists ============
-- Only the employer who created a shortlist entry may read/delete it.
alter table public.employer_shortlists enable row level security;
drop policy if exists "employer_shortlists_owner" on public.employer_shortlists;
create policy "employer_shortlists_owner" on public.employer_shortlists
 for all to authenticated
 using (employer_id = auth.uid())
 with check (employer_id = auth.uid());

-- ============ saved_jobs ============
-- Only the user who saved a job may read/delete that saved row.
alter table public.saved_jobs enable row level security;
drop policy if exists "saved_jobs_owner" on public.saved_jobs;
create policy "saved_jobs_owner" on public.saved_jobs
 for all to authenticated
 using (user_id = auth.uid())
 with check (user_id = auth.uid());

-- ============ job_alerts ============
-- Only the user who created an alert may read/update/delete it.
alter table public.job_alerts enable row level security;
drop policy if exists "job_alerts_owner" on public.job_alerts;
create policy "job_alerts_owner" on public.job_alerts
 for all to authenticated
 using (user_id = auth.uid())
 with check (user_id = auth.uid());

-- ============ storage: job-media and profile-media ============
-- Only signed-in users may upload to their own folder (first path
-- segment is the user id); anyone may read job media, profile media is
-- readable only by the owner and by anyone viewing a public profile.
-- Apply these in the Supabase dashboard under Storage > Policies if the
-- buckets already have policies, replacing any public write policy.
-- job-media: public read, owner-only write.
--   create policy "job-media public read" on storage.objects for select
--     to anon, authenticated using (bucket_id = 'job-media');
--   create policy "job-media owner write" on storage.objects for all
--     to authenticated using (bucket_id = 'job-media' and (storage.foldername(name))[1] = auth.uid()::text)
--     with check (bucket_id = 'job-media' and (storage.foldername(name))[1] = auth.uid()::text);
-- profile-media: owner-only read/write (images only; MIME is enforced
-- by the server upload route, see app/api/account/profile-photo/route.ts).
--   create policy "profile-media owner" on storage.objects for all
--     to authenticated using (bucket_id = 'profile-media' and (storage.foldername(name))[1] = auth.uid()::text)
--     with check (bucket_id = 'profile-media' and (storage.foldername(name))[1] = auth.uid()::text);
