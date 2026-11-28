create table public.github_survey_responses (
  id uuid primary key default gen_random_uuid(),
  submitted_at timestamptz not null default now(),
  frequency text not null check (frequency in ('daily', 'weekly', 'occasionally', 'never')),
  purpose text not null check (purpose in ('personal', 'work', 'learning', 'opensource', 'other', 'none')),
  feedback text check (char_length(feedback) <= 500)
);

alter table public.github_survey_responses enable row level security;
revoke all on public.github_survey_responses from public, anon, authenticated;
grant insert (frequency, purpose, feedback) on public.github_survey_responses to anon;

create policy "Public survey submissions"
  on public.github_survey_responses
  for insert to anon
  with check (true);
