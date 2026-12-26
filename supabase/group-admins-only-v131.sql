-- GupShup v131: group/room "sirf admin message kare" setting, server par bhi rok.
-- Supabase Dashboard > SQL Editor mein poora paste karke Run karo.
-- App v131 is SQL se pehle bhi chalti hai (setting description ke chhupe
-- nishan se rehti hai); ye SQL lagne ke baad asal column + RLS rok lag jati hai,
-- phir koi member screen badal kar bhi message nahi bhej sakta.

alter table public.groups add column if not exists admins_only boolean not null default false;
alter table public.rooms  add column if not exists admins_only boolean not null default false;

-- Pehle se lagi setting (chhupa nishan) column mein le aao
update public.groups set admins_only = true
 where description like '%[gupshup:admins-only]%';
update public.rooms set admins_only = true
 where description like '%[gupshup:admins-only]%';

-- Group message: member ho, mute/ban na ho, aur sirf-admin ho to
-- group owner ya Owner (is_admin) hi bheje
drop policy if exists p_gmsg_insert on public.group_messages;
create policy p_gmsg_insert on public.group_messages
  for insert to authenticated with check(sender = auth.uid()
    and exists(select 1 from group_members m
               where m.group_id = group_messages.group_id and m.user_id = auth.uid())
    and not public.is_banned('group', group_id::text, array['ban','kick','mute'])
    and (public.is_admin()
         or not exists(select 1 from groups g
                       where g.id = group_messages.group_id
                         and g.admins_only and g.owner <> auth.uid())));

-- Room message: sirf-admin ho to sirf Owner bheje
drop policy if exists p_roommsg_insert on public.room_messages;
create policy p_roommsg_insert on public.room_messages
  for insert to authenticated with check(sender = auth.uid()
    and not public.is_banned('room', room_id, array['ban','kick','mute'])
    and (public.is_admin()
         or not exists(select 1 from rooms r
                       where r.id = room_messages.room_id and r.admins_only)));

-- Member remove: group owner ya Owner kisi member ko nikal sakta hai
-- (admin-controls.sql mein pehle se hai, yahan dobara pakka kar diya)
drop policy if exists p_gm_delete on public.group_members;
create policy p_gm_delete on public.group_members
  for delete to authenticated using(user_id = auth.uid() or public.is_admin()
    or exists(select 1 from groups g
              where g.id = group_members.group_id and g.owner = auth.uid()));
