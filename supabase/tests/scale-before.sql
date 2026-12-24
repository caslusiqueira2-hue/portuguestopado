-- Synthetic fixtures, exclusively for the disposable CI database.
INSERT INTO auth.users(id,email,raw_user_meta_data,created_at,updated_at)
VALUES ('10000000-0000-4000-8000-000000000001','student@example.invalid','{"display_name":"Test student"}',now(),now()),
 ('10000000-0000-4000-8000-000000000002','admin@example.invalid','{"display_name":"Test administrator"}',now(),now()),
 ('10000000-0000-4000-8000-000000000003','expired@example.invalid','{"display_name":"Test expired"}',now(),now());
INSERT INTO public.user_roles(user_id,role) VALUES ('10000000-0000-4000-8000-000000000002','admin');
UPDATE public.profiles SET is_active=true,plan='completo',expires_at=now()+interval '1 day';
UPDATE public.profiles SET expires_at=now()-interval '1 day' WHERE user_id='10000000-0000-4000-8000-000000000003';
INSERT INTO public.user_xp(user_id,total_xp,level,lessons_completed,training_sessions,study_sessions)
VALUES ('10000000-0000-4000-8000-000000000001',450,3,4,5,6),
 ('10000000-0000-4000-8000-000000000002',150,2,1,2,3);
INSERT INTO public.lesson_progress(user_id,modulo_slug,progresso) VALUES ('10000000-0000-4000-8000-000000000001','interp-x-decod',50);
INSERT INTO public.user_streaks(user_id,streak_count,last_date) VALUES ('10000000-0000-4000-8000-000000000001',7,current_date);
