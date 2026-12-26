-- GupShup 2.0 Stage 1 (v132) — optional cleaner backend.
-- App abhi poll/quiz vote room_messages marker se asal server par
-- save karti hai, is liye ye SQL chalana lazmi nahi. Jab ye tables
-- ban jayein to aglay stage mein app in par shift ho sakti hai.
create table if not exists public.poll_votes(
 id uuid primary key default gen_random_uuid(),
 poll_day date not null, scope text not null check(scope in('pak','city')),
 city text default '', option_idx int not null,
 user_id uuid references public.profiles(id) on delete cascade,
 created_at timestamptz default now(),
 unique(poll_day,scope,city,user_id));
create table if not exists public.quiz_scores(
 id uuid primary key default gen_random_uuid(),
 quiz_day date not null, score int not null check(score between 0 and 5),
 user_id uuid references public.profiles(id) on delete cascade,
 created_at timestamptz default now(),
 unique(quiz_day,user_id));
alter table public.poll_votes enable row level security;
alter table public.quiz_scores enable row level security;
drop policy if exists p_poll_read on public.poll_votes;
create policy p_poll_read on public.poll_votes for select to authenticated using(true);
drop policy if exists p_poll_write on public.poll_votes;
create policy p_poll_write on public.poll_votes for insert to authenticated
 with check(user_id=auth.uid());
drop policy if exists p_poll_update on public.poll_votes;
create policy p_poll_update on public.poll_votes for update to authenticated
 using(user_id=auth.uid()) with check(user_id=auth.uid());
drop policy if exists p_quiz_read on public.quiz_scores;
create policy p_quiz_read on public.quiz_scores for select to authenticated using(true);
drop policy if exists p_quiz_write on public.quiz_scores;
create policy p_quiz_write on public.quiz_scores for insert to authenticated
 with check(user_id=auth.uid());
drop policy if exists p_quiz_update on public.quiz_scores;
create policy p_quiz_update on public.quiz_scores for update to authenticated
 using(user_id=auth.uid()) with check(user_id=auth.uid());
