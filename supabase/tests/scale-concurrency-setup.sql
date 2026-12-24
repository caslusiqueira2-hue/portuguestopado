-- CI-only disposable data, never run against production.
TRUNCATE public.aura_ai_usage;
INSERT INTO auth.users(id,email,raw_user_meta_data,created_at,updated_at)
SELECT ('30000000-0000-4000-8000-'||lpad(n::text,12,'0'))::uuid,'load-'||n||'@example.invalid','{}'::jsonb,now(),now()
FROM generate_series(1,50) AS n;
UPDATE public.profiles SET is_active=true,plan='completo',expires_at=now()+interval '1 day'
WHERE user_id::text LIKE '30000000-0000-4000-8000-%';
