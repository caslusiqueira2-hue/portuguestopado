SET ROLE service_role;
SELECT public.aura_reserve_ai(:'student_id'::uuid,'quiz');
