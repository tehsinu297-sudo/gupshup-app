-- GupShup v78: Owner room mein ek message pin kar sakay
-- (pinned = JSON text: message id, naam, chhota sa hissa)
-- Supabase Dashboard -> SQL Editor mein ye poora chala do.
-- Room badalna pehle se sirf Owner (is_admin) kar sakta hai,
-- is liye pin bhi sirf Owner hi laga/hata sakega.

alter table public.rooms add column if not exists pinned text;
