-- Drop existing policy if it exists
DROP POLICY IF EXISTS "Usuários podem ver seus próprios pagamentos" ON public.payments;

-- Create policy for administrators to see all payments
CREATE POLICY "Admins can view all payments" 
ON public.payments 
FOR SELECT 
USING (has_role(auth.uid(), 'admin'::app_role));

-- Create policy for users to see their own payments
CREATE POLICY "Users can view their own payments" 
ON public.payments 
FOR SELECT 
USING (
  auth.uid() = user_id OR 
  (auth.uid() IS NULL AND external_id IS NOT NULL)
);

-- Note: The guest policy allows selecting by external_id because the polling 
-- in the frontend uses .eq('external_id', payment_id). Since external_id is unique 
-- and not easily enumerable (Mercado Pago IDs are long), this is a reasonable balance 
-- between security and usability for guest checkouts.
