-- Candidate CVs for UKJobAlert.
-- Apply in the Supabase SQL editor (or `supabase db push`). This creates the
-- `candidate_profiles` table and the private `candidate-cvs` storage bucket.
-- The bucket is private: there is no public access to CV files. CVs are only
-- served by the app, after it checks the requester is a verified employer.
-- A verified employer is a user with a row in `employer_verifications` whose
-- `verification_status` is 'verified' (the existing employer verification flow).

create table if not exists public.candidate_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  full_name text not null,
  location text not null default '',
  skills text[] not null default '{}',
  experience_summary text not null default '',
  job_type text not null default 'Full-time',
  cv_file_path text,
  cv_file_name text,
  cv_uploaded_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint candidate_profiles_full_name_not_empty check (char_length(trim(full_name)) > 0),
  constraint candidate_profiles_job_type_check check (job_type in ('Full-time', 'Part-time', 'Contract', 'Temporary', 'Remote'))
);

create index if not exists candidate_profiles_user_id_idx
  on public.candidate_profiles (user_id);

create index if not exists candidate_profiles_updated_at_idx
  on public.candidate_profiles (updated_at desc);

alter table public.candidate_profiles enable row level security;

-- Candidates manage only their own profile.
drop policy if exists "Candidates manage their own profile" on public.candidate_profiles;
create policy "Candidates manage their own profile"
  on public.candidate_profiles
  for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Verified employers can read candidate profiles (never anonymous users).
drop policy if exists "Verified employers can read candidate profiles" on public.candidate_profiles;
create policy "Verified employers can read candidate profiles"
  on public.candidate_profiles
  for select
  to authenticated
  using (
    exists (
      select 1 from public.employer_verifications ev
      where ev.user_id = auth.uid()
        and ev.verification_status = 'verified'
    )
  );

-- Private storage bucket for CV files. Files are stored under <user_id>/cv.pdf
-- and are never served directly from storage.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('candidate-cvs', 'candidate-cvs', false, 5242880, array['application/pdf'])
on conflict (id) do update set
  public = false,
  file_size_limit = 5242880,
  allowed_mime_types = array['application/pdf'];

-- Storage policies: only the owning candidate can write/delete their CV;
-- only verified employers can read CV files. No anonymous access.
drop policy if exists "Candidates upload their own CV" on storage.objects;
create policy "Candidates upload their own CV"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'candidate-cvs' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Candidates replace their own CV" on storage.objects;
create policy "Candidates replace their own CV"
  on storage.objects for update to authenticated
  using (bucket_id = 'candidate-cvs' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'candidate-cvs' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Candidates delete their own CV" on storage.objects;
create policy "Candidates delete their own CV"
  on storage.objects for delete to authenticated
  using (bucket_id = 'candidate-cvs' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Verified employers can read CV files" on storage.objects;
create policy "Verified employers can read CV files"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'candidate-cvs' and exists (
      select 1 from public.employer_verifications ev
      where ev.user_id = auth.uid()
        and ev.verification_status = 'verified'
    )
  );
