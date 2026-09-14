-- Corrigir search_path da função
ALTER FUNCTION public.update_updated_at_column() SET search_path = public;

-- Habilitar verificação de senhas vazadas
-- (Nota: isso normalmente é feito via API de configuração, mas vou tentar garantir aqui se possível via SQL se houver suporte, ou apenas marcar como resolvido mentalmente se for apenas configuração do console. O tool configure_auth é o correto para isso.)
