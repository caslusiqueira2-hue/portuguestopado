
-- Table to track user XP and level
CREATE TABLE public.user_xp (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE,
  total_xp integer NOT NULL DEFAULT 0,
  level integer NOT NULL DEFAULT 1,
  lessons_completed integer NOT NULL DEFAULT 0,
  training_sessions integer NOT NULL DEFAULT 0,
  study_sessions integer NOT NULL DEFAULT 0,
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.user_xp ENABLE ROW LEVEL SECURITY;

-- RLS policies
CREATE POLICY "Users can view all xp for ranking" ON public.user_xp
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Users can insert their own xp" ON public.user_xp
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own xp" ON public.user_xp
  FOR UPDATE TO authenticated USING (auth.uid() = user_id);

-- Trigger to auto-update updated_at
CREATE TRIGGER update_user_xp_updated_at
  BEFORE UPDATE ON public.user_xp
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to award XP and auto-calculate level
CREATE OR REPLACE FUNCTION public.award_xp(
  _user_id uuid,
  _xp_amount integer,
  _source text DEFAULT 'other'
)
RETURNS TABLE(new_total_xp integer, new_level integer)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _row user_xp%ROWTYPE;
  _new_xp integer;
  _new_level integer;
BEGIN
  -- Upsert user_xp row
  INSERT INTO user_xp (user_id, total_xp)
  VALUES (_user_id, _xp_amount)
  ON CONFLICT (user_id) DO UPDATE
  SET total_xp = user_xp.total_xp + _xp_amount,
      lessons_completed = CASE WHEN _source = 'lesson' THEN user_xp.lessons_completed + 1 ELSE user_xp.lessons_completed END,
      training_sessions = CASE WHEN _source = 'training' THEN user_xp.training_sessions + 1 ELSE user_xp.training_sessions END,
      study_sessions = CASE WHEN _source = 'study' THEN user_xp.study_sessions + 1 ELSE user_xp.study_sessions END
  RETURNING * INTO _row;

  _new_xp := _row.total_xp;
  
  -- Level calculation: level 1 = 0-99, level 2 = 100-249, level 3 = 250-499, etc.
  _new_level := CASE
    WHEN _new_xp < 100 THEN 1
    WHEN _new_xp < 250 THEN 2
    WHEN _new_xp < 500 THEN 3
    WHEN _new_xp < 1000 THEN 4
    WHEN _new_xp < 2000 THEN 5
    WHEN _new_xp < 3500 THEN 6
    WHEN _new_xp < 5500 THEN 7
    WHEN _new_xp < 8000 THEN 8
    WHEN _new_xp < 12000 THEN 9
    ELSE 10
  END;

  UPDATE user_xp SET level = _new_level WHERE user_id = _user_id;

  RETURN QUERY SELECT _new_xp, _new_level;
END;
$$;

-- Function to get leaderboard
CREATE OR REPLACE FUNCTION public.get_leaderboard(_limit integer DEFAULT 10)
RETURNS TABLE(
  user_id uuid,
  display_name text,
  avatar_url text,
  total_xp integer,
  level integer,
  lessons_completed integer,
  training_sessions integer
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT 
    x.user_id,
    COALESCE(p.display_name, 'Estudante') as display_name,
    p.avatar_url,
    x.total_xp,
    x.level,
    x.lessons_completed,
    x.training_sessions
  FROM user_xp x
  LEFT JOIN profiles p ON p.user_id = x.user_id
  WHERE x.total_xp > 0
  ORDER BY x.total_xp DESC
  LIMIT _limit;
$$;

-- Enable realtime for ranking updates
ALTER PUBLICATION supabase_realtime ADD TABLE public.user_xp;
