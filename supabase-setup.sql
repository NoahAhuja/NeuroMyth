create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  topic_id text not null check (topic_id in (
    'our-brain-glows',
    'we-only-use-10-of-our-brain',
    'mozart-effect',
    'the-grandmother-cell',
    'phrenology'
  )),
  response_type text not null check (response_type in ('truth', 'fiction', 'rating')),
  rating smallint,
  created_at timestamptz not null default now(),
  constraint feedback_rating_matches_type check (
    (response_type = 'rating' and rating between 1 and 5)
    or (response_type in ('truth', 'fiction') and rating is null)
  )
);

alter table public.feedback enable row level security;

grant usage on schema public to anon;
grant insert on table public.feedback to anon;

drop policy if exists "Allow anonymous feedback submissions" on public.feedback;
create policy "Allow anonymous feedback submissions"
  on public.feedback
  for insert
  to anon
  with check (true);

create or replace function public.get_feedback_counts()
returns table (topic_id text, response_type text, vote_count bigint)
language sql
security definer
set search_path = ''
as $$
  select feedback.topic_id, feedback.response_type, count(*)::bigint
  from public.feedback as feedback
  where feedback.response_type in ('truth', 'fiction')
  group by feedback.topic_id, feedback.response_type;
$$;

revoke all on function public.get_feedback_counts() from public;
grant execute on function public.get_feedback_counts() to anon;
