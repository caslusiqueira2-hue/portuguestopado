DO $$
DECLARE admitted integer;
BEGIN
 SELECT count(*) INTO admitted FROM public.aura_ai_usage WHERE feature='quiz';
 IF admitted<>30 THEN RAISE EXCEPTION 'Expected 30 admitted concurrent calls, got %',admitted; END IF;
 RAISE NOTICE '50 concurrent requests: 30 admitted; 20 blocked by rolling-window quota.';
END $$;
