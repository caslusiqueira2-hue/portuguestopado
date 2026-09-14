
-- Add trial_days column to access_codes (NULL = 1 year default)
ALTER TABLE public.access_codes ADD COLUMN IF NOT EXISTS trial_days integer DEFAULT NULL;

-- Update redeem function to support trial_days
CREATE OR REPLACE FUNCTION public.redeem_access_code(_code text, _user_id uuid)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  code_row access_codes%ROWTYPE;
  _interval interval;
BEGIN
  SELECT * INTO code_row FROM access_codes WHERE code = _code AND is_used = false;
  IF NOT FOUND THEN
    RETURN false;
  END IF;

  -- Calculate expiration: use trial_days if set, otherwise 1 year
  IF code_row.trial_days IS NOT NULL THEN
    _interval := (code_row.trial_days || ' days')::interval;
  ELSE
    _interval := interval '1 year';
  END IF;

  UPDATE access_codes SET is_used = true, used_by = _user_id, used_at = now() WHERE id = code_row.id;
  UPDATE profiles SET is_active = true, expires_at = now() + _interval WHERE user_id = _user_id;
  RETURN true;
END;
$function$;
