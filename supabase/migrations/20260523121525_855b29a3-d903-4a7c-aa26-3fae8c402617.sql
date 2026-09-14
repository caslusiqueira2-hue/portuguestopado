-- Rename existing columns to match requested names
ALTER TABLE public.payments RENAME COLUMN user_name TO customer_name;
ALTER TABLE public.payments RENAME COLUMN user_email TO customer_email;
ALTER TABLE public.payments RENAME COLUMN external_id TO transaction_id;

-- Add new columns
ALTER TABLE public.payments 
ADD COLUMN IF NOT EXISTS customer_cpf TEXT,
ADD COLUMN IF NOT EXISTS product_name TEXT,
ADD COLUMN IF NOT EXISTS offer_id TEXT,
ADD COLUMN IF NOT EXISTS raw_payload JSONB;

-- Make plan_type optional as it might not be provided by all webhooks
ALTER TABLE public.payments ALTER COLUMN plan_type DROP NOT NULL;
