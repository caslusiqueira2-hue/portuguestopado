
-- 1. access_codes: drop overly-permissive SELECT (redemption goes through SECURITY DEFINER RPC)
DROP POLICY IF EXISTS "Users can validate codes" ON public.access_codes;

-- 2. payments: restrict reads to authenticated owner / admins only
DROP POLICY IF EXISTS "Users can view their own payments" ON public.payments;
CREATE POLICY "Users can view their own payments"
ON public.payments
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- 3. profiles: prevent users from self-assigning privileged fields
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
CREATE POLICY "Users can update their own profile"
ON public.profiles
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (
  auth.uid() = user_id
  AND role IS NOT DISTINCT FROM (SELECT p.role FROM public.profiles p WHERE p.user_id = auth.uid())
  AND plan IS NOT DISTINCT FROM (SELECT p.plan FROM public.profiles p WHERE p.user_id = auth.uid())
  AND subscription_status IS NOT DISTINCT FROM (SELECT p.subscription_status FROM public.profiles p WHERE p.user_id = auth.uid())
  AND expires_at IS NOT DISTINCT FROM (SELECT p.expires_at FROM public.profiles p WHERE p.user_id = auth.uid())
  AND is_active IS NOT DISTINCT FROM (SELECT p.is_active FROM public.profiles p WHERE p.user_id = auth.uid())
);

-- 4. realtime.messages: require authentication to subscribe to any channel
DROP POLICY IF EXISTS "Authenticated users can receive realtime" ON realtime.messages;
CREATE POLICY "Authenticated users can receive realtime"
ON realtime.messages
FOR SELECT
TO authenticated
USING (true);
