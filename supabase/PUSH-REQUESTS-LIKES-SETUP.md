# GupShup v43 — Friend request + Status like push notification setup

Code tayyar hai: `supabase/functions/send-push/index.ts` ab ye bhi handle karta hai:
- `friendships` INSERT (pending) → jisko request gayi, usay "👋 <naam> ne tumhein friend request bheji hai"
- `friendships` UPDATE (pending → accepted) → request karne wale ko "🎉 <naam> ne tumhari friend request accept kar li"
- `status_likes` INSERT → status wale ko "❤️ <naam> ne tumhara status like kiya" (apna like khud ko nahi)

Block aur Settings → Notifications ke toggles (Friend request / Status like / App band ho to bhi) server par bhi respect hote hain.

## Janu ko dashboard par ye karna hai (ek dafa)

### 1) Edge Function dobara deploy karo
Supabase Dashboard → Edge Functions → `send-push` → Code tab mein
`supabase/functions/send-push/index.ts` ka poora naya code paste karke **Deploy**.
- Verify JWT **OFF** hi rehne do (pehle se off hai).
- Secrets waisay hi hain (VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT, WEBHOOK_SECRET) — badalne ki zaroorat nahi.

### 2) Teen naye Database Webhooks banao
Dashboard → Database → Webhooks → **Create a new hook**, har ek mein:
- Type: **Supabase Edge Functions** → Function: `send-push`
- HTTP Headers mein wahi purana header: `x-webhook-secret` = (wahi secret jo push-messages mein hai)
- Timeout: default

| Hook ka naam | Table | Events |
|---|---|---|
| `push-friend-requests` | `friendships` | **Insert** |
| `push-friend-accepted` | `friendships` | **Update** |
| `push-status-likes` | `status_likes` | **Insert** |

Purane `push-messages` aur `push-group-messages` waisay hi rehne do.

### 3) SQL chalao
SQL Editor mein `supabase/push-requests-likes.sql` Run karo
(friendships/status_likes ko realtime mein dalta hai — app khuli ho to toast foran aaye).

### 4) Test
1. Ali app band kare (install + notification ijazat on ho).
2. Dost Ali ko friend request bheje → Ali ke phone par upar notification aani chahiye, tap karne par Friend Requests khul jayengi.
3. Dost Ali ka status like kare → "❤️ ... ne tumhara status like kiya" notification, tap par Status tab khulega.
4. Na aaye to Edge Functions → send-push → Logs dekho; webhook ka secret header ghalat ho to 401 aayega.
