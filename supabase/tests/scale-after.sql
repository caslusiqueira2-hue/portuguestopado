-- Fail loudly if reset affects accounts, existing study data or administrators.
DO $$
BEGIN
 IF NOT EXISTS (SELECT 1 FROM public.user_xp WHERE user_id='10000000-0000-4000-8000-000000000001' AND total_xp=0 AND level=1 AND lessons_completed=4 AND training_sessions=5 AND study_sessions=6) THEN RAISE EXCEPTION 'Student XP reset or historical counters invalid'; END IF;
 IF NOT EXISTS (SELECT 1 FROM public.user_xp WHERE user_id='10000000-0000-4000-8000-000000000002' AND total_xp=150 AND level=2) THEN RAISE EXCEPTION 'Admin XP changed'; END IF;
 IF NOT EXISTS (SELECT 1 FROM public.aura_xp_reset_snapshot WHERE user_id='10000000-0000-4000-8000-000000000001' AND previous_total_xp=450) THEN RAISE EXCEPTION 'Backup missing'; END IF;
 IF (SELECT count(*) FROM auth.users WHERE email LIKE '%@example.invalid')<>3 OR NOT EXISTS(SELECT 1 FROM public.lesson_progress WHERE user_id='10000000-0000-4000-8000-000000000001' AND progresso=50) OR NOT EXISTS(SELECT 1 FROM public.user_streaks WHERE user_id='10000000-0000-4000-8000-000000000001' AND streak_count=7) THEN RAISE EXCEPTION 'Historical account or study data changed'; END IF;
 IF has_function_privilege('authenticated','public.award_xp(uuid,integer,text)','EXECUTE') OR has_function_privilege('anon','public.get_leaderboard(integer)','EXECUTE') OR has_function_privilege('authenticated','public.aura_add_xp(uuid,text,integer,text)','EXECUTE') OR has_function_privilege('authenticated','public.aura_reserve_ai(uuid,text)','EXECUTE') THEN RAISE EXCEPTION 'Unsafe function privileges'; END IF;
END $$;
INSERT INTO public.aura_quiz_attempts(id,user_id,questions) VALUES ('20000000-0000-4000-8000-000000000001','10000000-0000-4000-8000-000000000001','[{"correta":2,"topic":"fonologia"}]');
SET ROLE authenticated;
SET request.jwt.claims = '{"sub":"10000000-0000-4000-8000-000000000001","role":"authenticated"}';
DO $$
DECLARE result jsonb; sid uuid;
BEGIN
 UPDATE public.user_xp SET total_xp=99999 WHERE user_id=auth.uid();
 IF (SELECT total_xp FROM public.user_xp WHERE user_id=auth.uid())<>0 THEN RAISE EXCEPTION 'Direct XP write allowed'; END IF;
 PERFORM public.aura_record_lesson('interp-x-decod',100);
 PERFORM public.aura_record_lesson('interp-x-decod',100);
 IF (SELECT total_xp FROM public.user_xp WHERE user_id=auth.uid())<>115 THEN RAISE EXCEPTION 'Lesson XP not idempotent'; END IF;
 result:=public.aura_complete_simulado('20000000-0000-4000-8000-000000000001','[2]');
 IF (result->>'correct')::int<>1 OR (result->>'xp')::int<>30 THEN RAISE EXCEPTION 'Quiz evaluation incorrect'; END IF;
 PERFORM public.aura_complete_simulado('20000000-0000-4000-8000-000000000001','[0]');
 IF (SELECT total_xp FROM public.user_xp WHERE user_id=auth.uid())<>145 THEN RAISE EXCEPTION 'Duplicate quiz XP'; END IF;
 sid:=public.aura_start_focus();
 IF public.aura_complete_focus(sid) THEN RAISE EXCEPTION 'Focus awarded before time elapsed'; END IF;
 PERFORM public.aura_cancel_focus(sid);
END $$;
RESET ROLE;
SET ROLE service_role;
DO $$
DECLARE result jsonb; i int;
BEGIN
 result:=public.aura_reserve_ai('10000000-0000-4000-8000-000000000003','quiz');
 IF (result->>'allowed')::boolean IS DISTINCT FROM false THEN RAISE EXCEPTION 'Expired account allowed'; END IF;
 FOR i IN 1..5 LOOP
  result:=public.aura_reserve_ai('10000000-0000-4000-8000-000000000001','essay');
  IF (result->>'allowed')::boolean IS DISTINCT FROM true THEN RAISE EXCEPTION 'Valid AI usage blocked'; END IF;
 END LOOP;
 result:=public.aura_reserve_ai('10000000-0000-4000-8000-000000000001','essay');
 IF result->>'reason' IS DISTINCT FROM 'daily' THEN RAISE EXCEPTION 'Daily limit not enforced'; END IF;
END $$;
RESET ROLE;
