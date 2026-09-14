ALTER TABLE public.payments 
ADD COLUMN IF NOT EXISTS user_email TEXT,
ADD COLUMN IF NOT EXISTS user_name TEXT;

-- Index for performance
CREATE INDEX IF NOT EXISTS idx_payments_external_id ON public.payments(external_id);
