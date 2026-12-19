-- GupShup v57: call invite par push notification (app band ho to bhi khabar)
-- Client startCall par is table mein ek row dalta hai; Database Webhook
-- (call_invites INSERT -> send-push) dusre bande ko "📞 call aa rahi hai"
-- wali notification bhejta hai. Table na ho to app khamoshi se skip karti hai.
create table if not exists public.call_invites (
  id uuid primary key default gen_random_uuid(),
  caller_id uuid not null references public.profiles(id) on delete cascade,
  callee_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null default 'voice',
  created_at timestamptz default now()
);
alter table public.call_invites enable row level security;
drop policy if exists p_call_inv_insert on public.call_invites;
create policy p_call_inv_insert on public.call_invites
  for insert to authenticated with check (caller_id = auth.uid());
drop policy if exists p_call_inv_read on public.call_invites;
create policy p_call_inv_read on public.call_invites
  for select to authenticated using (caller_id = auth.uid() or callee_id = auth.uid());
-- purani rows khud saaf (1 din se purani)
create or replace function public.clean_call_invites()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  delete from public.call_invites where created_at < now() - interval '1 day';
  return new;
end $$;
drop trigger if exists trg_clean_call_invites on public.call_invites;
create trigger trg_clean_call_invites
  after insert on public.call_invites
  for each row execute function public.clean_call_invites();
