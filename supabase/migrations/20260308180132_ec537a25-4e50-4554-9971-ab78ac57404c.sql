
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS expires_at timestamp with time zone DEFAULT NULL;

-- Update redeem_access_code to set 1-year expiry
CREATE OR REPLACE FUNCTION public.redeem_access_code(_code text, _user_id uuid)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $$
DECLARE
  code_row access_codes%ROWTYPE;
BEGIN
  SELECT * INTO code_row FROM access_codes WHERE code = _code AND is_used = false;
  IF NOT FOUND THEN
    RETURN false;
  END IF;

  UPDATE access_codes SET is_used = true, used_by = _user_id, used_at = now() WHERE id = code_row.id;
  UPDATE profiles SET is_active = true, expires_at = now() + interval '1 year' WHERE user_id = _user_id;
  RETURN true;
END;
$$;
