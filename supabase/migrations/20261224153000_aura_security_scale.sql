-- AURA security + scale; additive schema, preserve all existing data.
-- Payment tables, functions and existing payment logic are intentionally unchanged.
BEGIN;

CREATE INDEX IF NOT EXISTS aura_xp_rank_idx ON public.user_xp(total_xp DESC, user_id);
CREATE INDEX IF NOT EXISTS aura_progress_user_idx ON public.lesson_progress(user_id, modulo_slug);
CREATE INDEX IF NOT EXISTS aura_simulado_user_recent_idx ON public.simulado_results(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS aura_profiles_created_idx ON public.profiles(created_at DESC, user_id);
CREATE INDEX IF NOT EXISTS aura_profiles_active_idx ON public.profiles(is_active);
CREATE INDEX IF NOT EXISTS aura_contact_read_idx ON public.contact_messages(is_read, created_at DESC);
CREATE INDEX IF NOT EXISTS aura_codes_used_idx ON public.access_codes(is_used, created_at DESC);

-- A catalog allowlist and fixed phase sequence make award rules server-owned.
CREATE TABLE IF NOT EXISTS public.aura_lesson_catalog (
 slug text PRIMARY KEY, phase_order integer NOT NULL UNIQUE, is_challenge boolean NOT NULL DEFAULT false
);
INSERT INTO public.aura_lesson_catalog(slug,phase_order,is_challenge) VALUES
 ('interp-x-decod', 1, false),
 ('erros-interp', 2, false),
 ('generos', 3, false),
 ('tipologia', 4, false),
 ('citacao', 5, false),
 ('variacao', 6, false),
 ('coesao', 7, false),
 ('challenge-interpretacao', 8, true),
 ('fonemas', 9, false),
 ('encontros', 10, false),
 ('silabas', 11, false),
 ('acentuacao', 12, false),
 ('challenge-fonologia', 13, true),
 ('derivacao', 14, false),
 ('tipos-deriv', 15, false),
 ('composicao', 16, false),
 ('abreviacao', 17, false),
 ('hibridismo', 18, false),
 ('onomatopeia', 19, false),
 ('estrangeirismo', 20, false),
 ('challenge-formacao', 21, true),
 ('substantivo', 22, false),
 ('artigo', 23, false),
 ('adjetivo', 24, false),
 ('pronome', 25, false),
 ('verbo', 26, false),
 ('adverbio', 27, false),
 ('preposicao', 28, false),
 ('conjuncao', 29, false),
 ('interjeicao', 30, false),
 ('challenge-classes', 31, true),
 ('termos', 32, false),
 ('sujeito', 33, false),
 ('conc-verbal', 34, false),
 ('conc-nominal', 35, false),
 ('sub-sub', 36, false),
 ('sub-adj', 37, false),
 ('challenge-sintaxe', 38, true),
 ('crase', 39, false),
 ('pontuacao', 40, false),
 ('challenge-ortografia', 41, true)
ON CONFLICT (slug) DO NOTHING;
ALTER TABLE public.aura_lesson_catalog ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.aura_lesson_catalog FROM anon, authenticated;

CREATE TABLE IF NOT EXISTS public.aura_xp_events (
 user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 event_key text NOT NULL,
 amount integer NOT NULL CHECK(amount >= 0),
 source text NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(user_id,event_key)
);
ALTER TABLE public.aura_xp_events ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.aura_xp_events FROM anon, authenticated;

CREATE OR REPLACE FUNCTION public.aura_level(_xp integer) RETURNS integer
LANGUAGE sql IMMUTABLE SET search_path = '' AS $$
 SELECT CASE WHEN _xp < 100 THEN 1 WHEN _xp < 250 THEN 2 WHEN _xp < 500 THEN 3
 WHEN _xp < 1000 THEN 4 WHEN _xp < 2000 THEN 5 WHEN _xp < 3500 THEN 6
 WHEN _xp < 5500 THEN 7 WHEN _xp < 8000 THEN 8 WHEN _xp < 12000 THEN 9 ELSE 10 END
$$;

CREATE OR REPLACE FUNCTION public.aura_is_active(_uid uuid) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
 SELECT _uid IS NOT NULL AND (public.has_role(_uid,'admin'::public.app_role)
 OR EXISTS(SELECT 1 FROM public.profiles p WHERE p.user_id=_uid AND p.is_active AND (p.expires_at IS NULL OR p.expires_at>now())))
$$;

CREATE OR REPLACE FUNCTION public.aura_add_xp(_uid uuid,_key text,_amount integer,_source text)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE inserted integer;
BEGIN
 INSERT INTO public.aura_xp_events(user_id,event_key,amount,source)
 VALUES(_uid,_key,_amount,_source) ON CONFLICT DO NOTHING;
 GET DIAGNOSTICS inserted = ROW_COUNT;
 IF inserted = 0 THEN RETURN false; END IF;
 INSERT INTO public.user_xp AS x(user_id,total_xp,level,lessons_completed,training_sessions,study_sessions)
 VALUES(_uid,_amount,public.aura_level(_amount),(_source='lesson')::int,(_source='training')::int,(_source='study')::int)
 ON CONFLICT(user_id) DO UPDATE SET total_xp=x.total_xp+excluded.total_xp,
 level=public.aura_level(x.total_xp+excluded.total_xp),
 lessons_completed=x.lessons_completed+excluded.lessons_completed,
 training_sessions=x.training_sessions+excluded.training_sessions,
 study_sessions=x.study_sessions+excluded.study_sessions;
 RETURN true;
END $$;

CREATE OR REPLACE FUNCTION public.aura_touch_streak(_uid uuid) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE today date := (now() AT TIME ZONE 'America/Sao_Paulo')::date;
BEGIN
 INSERT INTO public.user_streaks AS s(user_id,streak_count,last_date) VALUES(_uid,1,today)
 ON CONFLICT(user_id) DO UPDATE SET streak_count=CASE WHEN s.last_date=today THEN s.streak_count
 WHEN s.last_date=today-1 THEN s.streak_count+1 ELSE 1 END, last_date=today;
END $$;

-- Block arbitrary client-side writes; perform the authorized ranking reset at the end.
DROP POLICY IF EXISTS "Users can insert their own xp" ON public.user_xp;
DROP POLICY IF EXISTS "Users can update their own xp" ON public.user_xp;
DROP POLICY IF EXISTS "Users can view all xp for ranking" ON public.user_xp;
CREATE POLICY "AURA own xp or admin read" ON public.user_xp FOR SELECT TO authenticated
USING(auth.uid()=user_id OR public.has_role(auth.uid(),'admin'::public.app_role));
REVOKE EXECUTE ON FUNCTION public.award_xp(uuid,integer,text) FROM PUBLIC,anon,authenticated;
REVOKE EXECUTE ON FUNCTION public.aura_add_xp(uuid,text,integer,text) FROM PUBLIC,anon,authenticated;
REVOKE EXECUTE ON FUNCTION public.aura_touch_streak(uuid) FROM PUBLIC,anon,authenticated;
REVOKE EXECUTE ON FUNCTION public.aura_is_active(uuid) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.aura_is_active(uuid) TO service_role;

-- Existing progress marks are not re-awarded. New updates only advance.
DROP POLICY IF EXISTS "Users can insert their own progress" ON public.lesson_progress;
DROP POLICY IF EXISTS "Users can update their own progress" ON public.lesson_progress;
DROP POLICY IF EXISTS "Users can insert their own streak" ON public.user_streaks;
DROP POLICY IF EXISTS "Users can update their own streak" ON public.user_streaks;
CREATE OR REPLACE FUNCTION public.aura_record_lesson(_slug text,_progress integer) RETURNS integer
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE uid uuid := auth.uid(); old_progress integer; target integer; step integer;
BEGIN
 IF NOT public.aura_is_active(uid) THEN RAISE EXCEPTION 'Acesso não autorizado'; END IF;
 IF _progress IS NULL OR _progress < 0 OR _progress > 100 OR NOT EXISTS(
 SELECT 1 FROM public.aura_lesson_catalog WHERE slug=_slug AND NOT is_challenge) THEN RAISE EXCEPTION 'Progresso inválido'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(uid::text||':'||_slug,0));
 SELECT progresso INTO old_progress FROM public.lesson_progress WHERE user_id=uid AND modulo_slug=_slug;
 old_progress := coalesce(old_progress,0);
 target := greatest(old_progress,_progress);
 INSERT INTO public.lesson_progress AS lp(user_id,modulo_slug,progresso) VALUES(uid,_slug,target)
 ON CONFLICT(user_id,modulo_slug) DO UPDATE SET progresso=greatest(lp.progresso,excluded.progresso);
 IF target>old_progress THEN
  FOR step IN 1..3 LOOP
   IF old_progress<step*25 AND target>=step*25 THEN
    PERFORM public.aura_add_xp(uid,'lesson:'||_slug||':step:'||step,15,'section');
   END IF;
  END LOOP;
  IF old_progress<100 AND target=100 THEN PERFORM public.aura_add_xp(uid,'lesson:'||_slug||':complete',100,'lesson'); END IF;
  PERFORM public.aura_touch_streak(uid);
 END IF;
 RETURN target;
END $$;

CREATE TABLE IF NOT EXISTS public.aura_training_progress (
 user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 phase_slug text NOT NULL REFERENCES public.aura_lesson_catalog(slug),
 score integer NOT NULL CHECK(score>=0), total integer NOT NULL CHECK(total BETWEEN 1 AND 20 AND score<=total),
 updated_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(user_id,phase_slug)
);
ALTER TABLE public.aura_training_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "AURA training own read" ON public.aura_training_progress FOR SELECT TO authenticated USING(auth.uid()=user_id);
GRANT SELECT ON public.aura_training_progress TO authenticated;
REVOKE INSERT,UPDATE,DELETE ON public.aura_training_progress FROM anon,authenticated;
CREATE OR REPLACE FUNCTION public.aura_record_training(_phase text,_score integer,_total integer) RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE uid uuid := auth.uid(); pos integer; awarded boolean;
BEGIN
 IF NOT (public.has_role(uid,'admin'::public.app_role) OR EXISTS(SELECT 1 FROM public.profiles WHERE user_id=uid AND plan='completo')) THEN RAISE EXCEPTION 'Plano completo necessário'; END IF;
 IF NOT public.aura_is_active(uid) THEN RAISE EXCEPTION 'Acesso não autorizado'; END IF;
 SELECT phase_order INTO pos FROM public.aura_lesson_catalog WHERE slug=_phase;
 IF pos IS NULL OR _total IS NULL OR _total NOT BETWEEN 1 AND 20 OR _score IS NULL OR _score NOT BETWEEN 0 AND _total
 THEN RAISE EXCEPTION 'Atividade inválida'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(uid::text||':training',0));
 IF pos>1 AND NOT EXISTS(SELECT 1 FROM public.aura_training_progress p JOIN public.aura_lesson_catalog c ON c.slug=p.phase_slug
 WHERE p.user_id=uid AND c.phase_order=pos-1) THEN RAISE EXCEPTION 'Conclua a fase anterior'; END IF;
 INSERT INTO public.aura_training_progress(user_id,phase_slug,score,total) VALUES(uid,_phase,_score,_total)
 ON CONFLICT(user_id,phase_slug) DO UPDATE SET score=excluded.score,total=excluded.total,updated_at=now();
 awarded:=public.aura_add_xp(uid,'training:'||_phase,50,'training');
 PERFORM public.aura_touch_streak(uid); RETURN awarded;
END $$;

-- Server-issued quiz IDs: only the server computes the persisted score and XP.
CREATE TABLE IF NOT EXISTS public.aura_quiz_attempts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 questions jsonb NOT NULL CHECK(jsonb_typeof(questions)='array' AND jsonb_array_length(questions) BETWEEN 1 AND 15),
 created_at timestamptz NOT NULL DEFAULT now(), completed_at timestamptz, result jsonb
);
ALTER TABLE public.aura_quiz_attempts ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.aura_quiz_attempts FROM anon,authenticated;
GRANT SELECT,INSERT,UPDATE ON public.aura_quiz_attempts TO service_role;
CREATE INDEX IF NOT EXISTS aura_quiz_user_time_idx ON public.aura_quiz_attempts(user_id,created_at DESC);
DROP POLICY IF EXISTS "Users can insert their own results" ON public.simulado_results;
CREATE OR REPLACE FUNCTION public.aura_complete_simulado(_attempt uuid,_answers jsonb) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE uid uuid := auth.uid(); rec public.aura_quiz_attempts%ROWTYPE; item jsonb; i integer := 0;
 hits integer := 0; n integer; correct boolean; topic text; stats jsonb := '{}'::jsonb; weak text[]; topics text[]; outcome jsonb;
BEGIN
 IF NOT (public.has_role(uid,'admin'::public.app_role) OR EXISTS(SELECT 1 FROM public.profiles WHERE user_id=uid AND plan='completo')) THEN RAISE EXCEPTION 'Plano completo necessário'; END IF;
 IF NOT public.aura_is_active(uid) THEN RAISE EXCEPTION 'Acesso não autorizado'; END IF;
 SELECT * INTO rec FROM public.aura_quiz_attempts WHERE id=_attempt AND user_id=uid FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Simulado não encontrado'; END IF;
 IF rec.completed_at IS NOT NULL THEN RETURN rec.result; END IF;
 IF rec.created_at < now()-interval '7 days' OR jsonb_typeof(_answers) IS DISTINCT FROM 'array' THEN RAISE EXCEPTION 'Simulado expirado ou respostas inválidas'; END IF;
 n:=jsonb_array_length(rec.questions);
 IF jsonb_array_length(_answers)<>n THEN RAISE EXCEPTION 'Respostas incompletas'; END IF;
 FOR item IN SELECT value FROM jsonb_array_elements(rec.questions) LOOP
  IF jsonb_typeof(_answers->i) IS DISTINCT FROM 'number' OR (_answers->>i) !~ '^[0-3]$' THEN RAISE EXCEPTION 'Resposta inválida'; END IF;
  correct:=(_answers->>i)::int=(item->>'correta')::int;
  IF correct THEN hits:=hits+1; END IF;
  topic:=coalesce(item->>'topic','geral');
  stats:=jsonb_set(stats,ARRAY[topic],jsonb_build_object('total',coalesce((stats->topic->>'total')::int,0)+1,
   'correct',coalesce((stats->topic->>'correct')::int,0)+correct::int),true);
  i:=i+1;
 END LOOP;
 SELECT coalesce(array_agg(k),ARRAY[]::text[]) INTO topics FROM jsonb_object_keys(stats) AS keys(k);
 SELECT coalesce(array_agg(k),ARRAY[]::text[]) INTO weak FROM jsonb_each(stats) AS e(k,v)
 WHERE (v->>'correct')::numeric/(v->>'total')::numeric<0.6;
 INSERT INTO public.simulado_results(user_id,topics,total_questions,correct_answers,score_pct,topic_stats,weak_topics)
 VALUES(uid,topics,n,hits,round(hits*100.0/n),stats,weak);
 PERFORM public.aura_add_xp(uid,'quiz:'||_attempt,hits*10+20,'training');
 PERFORM public.aura_touch_streak(uid);
 outcome:=jsonb_build_object('correct',hits,'total',n,'xp',hits*10+20);
 UPDATE public.aura_quiz_attempts SET completed_at=now(),result=outcome WHERE id=_attempt;
 RETURN outcome;
END $$;

-- Focus time must elapse on the server, and each session earns XP at most once.
CREATE TABLE IF NOT EXISTS public.aura_focus_sessions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 started_at timestamptz NOT NULL DEFAULT now(), completed_at timestamptz, cancelled_at timestamptz
);
CREATE UNIQUE INDEX IF NOT EXISTS aura_focus_one_open_idx ON public.aura_focus_sessions(user_id) WHERE completed_at IS NULL AND cancelled_at IS NULL;
CREATE INDEX IF NOT EXISTS aura_focus_user_completed_idx ON public.aura_focus_sessions(user_id,completed_at DESC);
ALTER TABLE public.aura_focus_sessions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "AURA focus own read" ON public.aura_focus_sessions FOR SELECT TO authenticated USING(auth.uid()=user_id);
GRANT SELECT ON public.aura_focus_sessions TO authenticated;
REVOKE INSERT,UPDATE,DELETE ON public.aura_focus_sessions FROM anon,authenticated;
CREATE OR REPLACE FUNCTION public.aura_start_focus() RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE uid uuid:=auth.uid(); sid uuid;
BEGIN
 IF NOT public.aura_is_active(uid) THEN RAISE EXCEPTION 'Acesso não autorizado'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(uid::text||':focus',0));
 UPDATE public.aura_focus_sessions SET cancelled_at=now() WHERE user_id=uid AND completed_at IS NULL AND cancelled_at IS NULL;
 INSERT INTO public.aura_focus_sessions(user_id) VALUES(uid) RETURNING id INTO sid; RETURN sid;
END $$;
CREATE OR REPLACE FUNCTION public.aura_cancel_focus(_id uuid) RETURNS void
LANGUAGE sql SECURITY DEFINER SET search_path = '' AS $$
 UPDATE public.aura_focus_sessions SET cancelled_at=now() WHERE user_id=auth.uid() AND id=_id AND completed_at IS NULL AND cancelled_at IS NULL
$$;
CREATE OR REPLACE FUNCTION public.aura_complete_focus(_id uuid) RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE uid uuid:=auth.uid(); done uuid;
BEGIN
 IF NOT public.aura_is_active(uid) THEN RAISE EXCEPTION 'Acesso não autorizado'; END IF;
 UPDATE public.aura_focus_sessions SET completed_at=now() WHERE user_id=uid AND id=_id AND completed_at IS NULL AND cancelled_at IS NULL
 AND started_at<=now()-interval '25 minutes' RETURNING id INTO done;
 IF done IS NULL THEN RETURN false; END IF;
 PERFORM public.aura_add_xp(uid,'focus:'||done,30,'study');
 PERFORM public.aura_touch_streak(uid); RETURN true;
END $$;
CREATE OR REPLACE FUNCTION public.aura_focus_stats() RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
 SELECT jsonb_build_object('minutes',count(*)*25,'today',count(*) FILTER(WHERE (completed_at AT TIME ZONE 'America/Sao_Paulo')::date=(now() AT TIME ZONE 'America/Sao_Paulo')::date))
 FROM public.aura_focus_sessions WHERE user_id=auth.uid() AND completed_at IS NOT NULL
$$;

-- Individually scoped flashcards with optimistic versioning; writes only to own records.
CREATE TABLE IF NOT EXISTS public.aura_student_state (
 user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE, kind text NOT NULL CHECK(kind IN ('flashcards')),
 data jsonb NOT NULL CHECK(pg_column_size(data)<=512000), updated_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(user_id,kind)
);
ALTER TABLE public.aura_student_state ENABLE ROW LEVEL SECURITY;
CREATE POLICY "AURA state own read" ON public.aura_student_state FOR SELECT TO authenticated USING(auth.uid()=user_id);
GRANT SELECT ON public.aura_student_state TO authenticated;
REVOKE INSERT,UPDATE,DELETE ON public.aura_student_state FROM anon,authenticated;
CREATE OR REPLACE FUNCTION public.aura_save_flashcards(_cards jsonb) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE uid uuid:=auth.uid(); old_cards jsonb; merged jsonb;
BEGIN
 IF NOT public.aura_is_active(uid) THEN RAISE EXCEPTION 'Acesso não autorizado'; END IF;
 IF jsonb_typeof(_cards) IS DISTINCT FROM 'array' OR jsonb_array_length(_cards)>500 OR pg_column_size(_cards)>512000 THEN RAISE EXCEPTION 'Cartões inválidos'; END IF;
 IF EXISTS(SELECT 1 FROM jsonb_array_elements(_cards) c WHERE jsonb_typeof(c)<>'object' OR coalesce(c->>'id','')=''
 OR length(coalesce(c->>'front',''))>2000 OR length(coalesce(c->>'back',''))>4000) THEN RAISE EXCEPTION 'Cartão inválido'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(uid::text||':flashcards',0));
 SELECT data INTO old_cards FROM public.aura_student_state WHERE user_id=uid AND kind='flashcards';
 SELECT coalesce(jsonb_agg(v ORDER BY n),'[]'::jsonb) INTO merged FROM (
 SELECT DISTINCT ON (v->>'id') v,n FROM (
 SELECT value v, ordinality n, 0 p FROM jsonb_array_elements(coalesce(old_cards,'[]'::jsonb)) WITH ORDINALITY
 UNION ALL SELECT value, ordinality,1 FROM jsonb_array_elements(_cards) WITH ORDINALITY
 ) items ORDER BY v->>'id',coalesce(v->>'updatedAt','') DESC,p DESC,n DESC) dedup;
 IF jsonb_array_length(merged)>500 OR pg_column_size(merged)>512000 THEN RAISE EXCEPTION 'Limite de cartões atingido'; END IF;
 INSERT INTO public.aura_student_state(user_id,kind,data) VALUES(uid,'flashcards',merged)
 ON CONFLICT(user_id,kind) DO UPDATE SET data=excluded.data,updated_at=now();
 RETURN merged;
END $$;

-- Atomic rate control: default quotas are configurable by service_role only.
CREATE TABLE IF NOT EXISTS public.aura_ai_limits (
 feature text PRIMARY KEY, daily_per_user integer NOT NULL CHECK(daily_per_user>0),
 global_per_minute integer NOT NULL CHECK(global_per_minute>0)
);
INSERT INTO public.aura_ai_limits VALUES ('essay',5,30),('quiz',10,30),('routine',3,30) ON CONFLICT DO NOTHING;
CREATE TABLE IF NOT EXISTS public.aura_ai_usage (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 feature text NOT NULL REFERENCES public.aura_ai_limits(feature), created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS aura_ai_usage_recent_idx ON public.aura_ai_usage(created_at DESC);
CREATE INDEX IF NOT EXISTS aura_ai_usage_user_idx ON public.aura_ai_usage(user_id,feature,created_at DESC);
ALTER TABLE public.aura_ai_limits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.aura_ai_usage ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.aura_ai_limits,public.aura_ai_usage FROM anon,authenticated;
GRANT SELECT,UPDATE ON public.aura_ai_limits TO service_role;
GRANT SELECT,INSERT,DELETE ON public.aura_ai_usage TO service_role;
CREATE OR REPLACE FUNCTION public.aura_reserve_ai(_uid uuid,_feature text) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE rule public.aura_ai_limits%ROWTYPE; used_count bigint; burst_count bigint; cap integer;
BEGIN
 IF NOT public.aura_is_active(_uid) OR NOT (public.has_role(_uid,'admin'::public.app_role) OR EXISTS(
 SELECT 1 FROM public.profiles WHERE user_id=_uid AND plan='completo')) THEN RETURN jsonb_build_object('allowed',false,'reason','plan'); END IF;
 SELECT * INTO rule FROM public.aura_ai_limits WHERE feature=_feature;
 IF NOT FOUND THEN RETURN jsonb_build_object('allowed',false,'reason','feature'); END IF;
 -- Global lock ensures parallel calls cannot bypass a shared gateway limit.
 PERFORM pg_advisory_xact_lock(hashtextextended('aura-ai-gateway',0));
 SELECT count(*) INTO used_count FROM public.aura_ai_usage WHERE user_id=_uid AND feature=_feature
 AND created_at>=date_trunc('day',now() AT TIME ZONE 'America/Sao_Paulo') AT TIME ZONE 'America/Sao_Paulo';
 IF used_count>=rule.daily_per_user THEN RETURN jsonb_build_object('allowed',false,'reason','daily'); END IF;
 SELECT min(global_per_minute) INTO cap FROM public.aura_ai_limits;
 SELECT count(*) INTO burst_count FROM public.aura_ai_usage WHERE created_at>now()-interval '1 minute';
 IF burst_count>=cap THEN RETURN jsonb_build_object('allowed',false,'reason','busy'); END IF;
 INSERT INTO public.aura_ai_usage(user_id,feature) VALUES(_uid,_feature);
 RETURN jsonb_build_object('allowed',true,'remaining',rule.daily_per_user-used_count-1);
END $$;
REVOKE EXECUTE ON FUNCTION public.aura_reserve_ai(uuid,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.aura_reserve_ai(uuid,text) TO service_role;

-- Explicit admin XP override (no arbitrary user writes).
CREATE OR REPLACE FUNCTION public.aura_admin_set_xp(_uid uuid,_xp integer) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
 IF NOT public.has_role(auth.uid(),'admin'::public.app_role) THEN RAISE EXCEPTION 'Acesso restrito'; END IF;
 IF _xp IS NULL OR _xp NOT BETWEEN 0 AND 10000000 OR NOT EXISTS(SELECT 1 FROM public.profiles WHERE user_id=_uid) THEN RAISE EXCEPTION 'XP inválido'; END IF;
 INSERT INTO public.user_xp(user_id,total_xp,level) VALUES(_uid,_xp,public.aura_level(_xp))
 ON CONFLICT(user_id) DO UPDATE SET total_xp=excluded.total_xp,level=excluded.level;
END $$;

CREATE OR REPLACE FUNCTION public.aura_admin_progress(_users uuid[])
RETURNS TABLE(user_id uuid,total integer,completed integer,average integer)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = '' AS $$
BEGIN
 IF NOT public.has_role(auth.uid(),'admin'::public.app_role) THEN RAISE EXCEPTION 'Acesso restrito'; END IF;
 IF coalesce(cardinality(_users),0)>50 THEN RAISE EXCEPTION 'Página muito grande'; END IF;
 RETURN QUERY SELECT p.user_id,count(*)::int,count(*) FILTER(WHERE p.progresso=100)::int,round(avg(p.progresso))::int
 FROM public.lesson_progress p WHERE p.user_id=ANY(_users) GROUP BY p.user_id;
END $$;

-- Limit ranking output, guard execution and stable tie order.
CREATE OR REPLACE FUNCTION public.get_leaderboard(_limit integer DEFAULT 10)
RETURNS TABLE(user_id uuid,display_name text,avatar_url text,total_xp integer,level integer,lessons_completed integer,training_sessions integer)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
 SELECT x.user_id,coalesce(p.display_name,'Estudante'),p.avatar_url,x.total_xp,x.level,x.lessons_completed,x.training_sessions
 FROM public.user_xp x LEFT JOIN public.profiles p ON p.user_id=x.user_id
 WHERE auth.uid() IS NOT NULL AND x.total_xp>0 ORDER BY x.total_xp DESC,x.user_id LIMIT greatest(1,least(coalesce(_limit,10),50))
$$;
REVOKE EXECUTE ON FUNCTION public.get_leaderboard(integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.get_leaderboard(integer) TO authenticated;

-- Replace redemption with an atomic single-use transaction, requiring the authenticated owner.
-- No payment integration or billing table changes.
CREATE OR REPLACE FUNCTION public.redeem_access_code(_code text,_user_id uuid) RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE days integer; affected integer;
BEGIN
 IF auth.uid() IS NULL OR auth.uid()<>_user_id THEN RETURN false; END IF;
 UPDATE public.access_codes SET is_used=true,used_by=_user_id,used_at=now()
 WHERE code=upper(trim(_code)) AND NOT is_used RETURNING trial_days INTO days;
 GET DIAGNOSTICS affected=ROW_COUNT;
 IF affected=0 THEN RETURN false; END IF;
 UPDATE public.profiles SET is_active=true,expires_at=now()+CASE WHEN days IS NOT NULL THEN make_interval(days=>greatest(1,days)) ELSE interval '1 year' END WHERE user_id=_user_id;
 RETURN true;
END $$;
REVOKE EXECUTE ON FUNCTION public.redeem_access_code(text,uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.redeem_access_code(text,uuid) TO authenticated;

REVOKE EXECUTE ON FUNCTION public.aura_record_lesson(text,integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.aura_record_lesson(text,integer) TO authenticated;
REVOKE EXECUTE ON FUNCTION public.aura_record_training(text,integer,integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.aura_record_training(text,integer,integer) TO authenticated;
REVOKE EXECUTE ON FUNCTION public.aura_complete_simulado(uuid,jsonb) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.aura_complete_simulado(uuid,jsonb) TO authenticated;
REVOKE EXECUTE ON FUNCTION public.aura_start_focus() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.aura_start_focus() TO authenticated;
REVOKE EXECUTE ON FUNCTION public.aura_cancel_focus(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.aura_cancel_focus(uuid) TO authenticated;
REVOKE EXECUTE ON FUNCTION public.aura_complete_focus(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.aura_complete_focus(uuid) TO authenticated;
REVOKE EXECUTE ON FUNCTION public.aura_focus_stats() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.aura_focus_stats() TO authenticated;
REVOKE EXECUTE ON FUNCTION public.aura_save_flashcards(jsonb) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.aura_save_flashcards(jsonb) TO authenticated;
REVOKE EXECUTE ON FUNCTION public.aura_admin_set_xp(uuid,integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.aura_admin_set_xp(uuid,integer) TO authenticated;
REVOKE EXECUTE ON FUNCTION public.aura_admin_progress(uuid[]) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.aura_admin_progress(uuid[]) TO authenticated;
-- Optional import for historical, unscoped browser data: only after the student
-- confirms ownership; imported history never grants new ranking XP.
CREATE TABLE IF NOT EXISTS public.aura_legacy_imports (
 user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 kind text NOT NULL CHECK(kind IN ('training','focus')),
 legacy_minutes integer NOT NULL DEFAULT 0 CHECK(legacy_minutes BETWEEN 0 AND 1000000),
 created_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(user_id,kind)
);
ALTER TABLE public.aura_legacy_imports ENABLE ROW LEVEL SECURITY;
CREATE POLICY "AURA legacy own read" ON public.aura_legacy_imports FOR SELECT TO authenticated USING(auth.uid()=user_id);
GRANT SELECT ON public.aura_legacy_imports TO authenticated;
REVOKE INSERT,UPDATE,DELETE ON public.aura_legacy_imports FROM anon,authenticated;
CREATE OR REPLACE FUNCTION public.aura_import_training(_legacy jsonb) RETURNS integer
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE uid uuid:=auth.uid(); ph record; entry jsonb; cnt integer:=0; n integer; hits integer; changed integer;
BEGIN
 IF NOT (public.has_role(uid,'admin'::public.app_role) OR EXISTS(SELECT 1 FROM public.profiles WHERE user_id=uid AND plan='completo')) THEN RAISE EXCEPTION 'Plano completo necessário'; END IF;
 IF NOT public.aura_is_active(uid) OR jsonb_typeof(_legacy) IS DISTINCT FROM 'object' OR pg_column_size(_legacy)>100000 THEN RAISE EXCEPTION 'Dados inválidos'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(uid::text||':training',0));
 IF EXISTS(SELECT 1 FROM public.aura_legacy_imports WHERE user_id=uid AND kind='training') THEN RETURN 0; END IF;
 FOR ph IN SELECT slug FROM public.aura_lesson_catalog ORDER BY phase_order LOOP
  IF EXISTS(SELECT 1 FROM public.aura_training_progress WHERE user_id=uid AND phase_slug=ph.slug) THEN CONTINUE; END IF;
  entry:=_legacy->ph.slug;
  IF entry IS NULL OR coalesce(entry->>'completed','false')<>'true' THEN EXIT; END IF;
  IF coalesce(entry->>'total','') !~ '^[0-9]{1,2}$' OR coalesce(entry->>'score','') !~ '^[0-9]{1,2}$' THEN EXIT; END IF;
  n:=(entry->>'total')::int; hits:=(entry->>'score')::int;
  IF n NOT BETWEEN 1 AND 20 OR hits NOT BETWEEN 0 AND n THEN EXIT; END IF;
  INSERT INTO public.aura_training_progress(user_id,phase_slug,score,total) VALUES(uid,ph.slug,hits,n) ON CONFLICT DO NOTHING;
  GET DIAGNOSTICS changed=ROW_COUNT;cnt:=cnt+changed;
  INSERT INTO public.aura_xp_events(user_id,event_key,amount,source) VALUES(uid,'training:'||ph.slug,0,'legacy') ON CONFLICT DO NOTHING;
 END LOOP;
 INSERT INTO public.aura_legacy_imports(user_id,kind) VALUES(uid,'training') ON CONFLICT DO NOTHING;
 RETURN cnt;
END $$;
CREATE OR REPLACE FUNCTION public.aura_import_focus(_minutes integer) RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE uid uuid:=auth.uid(); n integer;
BEGIN
 IF NOT public.aura_is_active(uid) OR _minutes IS NULL OR _minutes NOT BETWEEN 1 AND 1000000 THEN RAISE EXCEPTION 'Minutos inválidos'; END IF;
 INSERT INTO public.aura_legacy_imports(user_id,kind,legacy_minutes) VALUES(uid,'focus',_minutes) ON CONFLICT DO NOTHING;
 GET DIAGNOSTICS n=ROW_COUNT;RETURN n=1;
END $$;
CREATE OR REPLACE FUNCTION public.aura_focus_stats() RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
 SELECT jsonb_build_object('minutes',count(*)*25+coalesce((SELECT legacy_minutes FROM public.aura_legacy_imports WHERE user_id=auth.uid() AND kind='focus'),0),
 'today',count(*) FILTER(WHERE (completed_at AT TIME ZONE 'America/Sao_Paulo')::date=(now() AT TIME ZONE 'America/Sao_Paulo')::date),
 'legacy_imported',EXISTS(SELECT 1 FROM public.aura_legacy_imports WHERE user_id=auth.uid() AND kind='focus'))
 FROM public.aura_focus_sessions WHERE user_id=auth.uid() AND completed_at IS NOT NULL
$$;
REVOKE EXECUTE ON FUNCTION public.aura_import_training(jsonb),public.aura_import_focus(integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.aura_import_training(jsonb),public.aura_import_focus(integer) TO authenticated;

-- Authorized one-time ranking reset. Preserve educational counters/progress and a restricted rollback snapshot.
CREATE TABLE IF NOT EXISTS public.aura_xp_reset_snapshot (
 user_id uuid PRIMARY KEY,
 previous_total_xp integer NOT NULL, previous_level integer NOT NULL, captured_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.aura_xp_reset_snapshot ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.aura_xp_reset_snapshot FROM anon,authenticated;
GRANT SELECT ON public.aura_xp_reset_snapshot TO service_role;
INSERT INTO public.aura_xp_reset_snapshot(user_id,previous_total_xp,previous_level)
SELECT user_id,total_xp,level FROM public.user_xp WHERE (total_xp<>0 OR level<>1)
 AND NOT public.has_role(user_id,'admin'::public.app_role) ON CONFLICT(user_id) DO NOTHING;
UPDATE public.user_xp SET total_xp=0,level=1 WHERE (total_xp<>0 OR level<>1)
 AND NOT public.has_role(user_id,'admin'::public.app_role);
COMMIT;
