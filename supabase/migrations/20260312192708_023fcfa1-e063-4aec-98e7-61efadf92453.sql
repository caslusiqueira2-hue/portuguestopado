
CREATE TABLE public.simulado_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  topics text[] NOT NULL DEFAULT '{}',
  total_questions integer NOT NULL,
  correct_answers integer NOT NULL,
  score_pct integer NOT NULL,
  topic_stats jsonb NOT NULL DEFAULT '{}',
  weak_topics text[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.simulado_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert their own results" ON public.simulado_results
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own results" ON public.simulado_results
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all results" ON public.simulado_results
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE INDEX idx_simulado_results_user ON public.simulado_results(user_id);
CREATE INDEX idx_simulado_results_created ON public.simulado_results(created_at DESC);
