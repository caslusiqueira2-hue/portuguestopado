import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const { email, cpf } = await req.json();
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanCpf = String(cpf || '').replace(/\D/g, '');

    if (!cleanEmail || cleanCpf.length < 11) {
      return json({ error: 'Informe e-mail e CPF válidos.' }, 400);
    }

    const admin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    // Find profile by email + cpf match
    const { data: profile, error: pErr } = await admin
      .from('profiles')
      .select('user_id, cpf, email')
      .eq('email', cleanEmail)
      .maybeSingle();

    if (pErr) console.error('profile lookup', pErr);

    if (!profile) {
      return json({ error: 'Não encontramos uma conta com esse e-mail. Verifique se a compra foi concluída.' }, 404);
    }

    const profCpf = String(profile.cpf || '').replace(/\D/g, '');
    if (!profCpf || profCpf !== cleanCpf) {
      return json({ error: 'CPF não confere com o cadastro deste e-mail.' }, 403);
    }

    const tempPass = cleanCpf.slice(0, 6);

    const { error: uErr } = await admin.auth.admin.updateUserById(profile.user_id, {
      password: tempPass,
    });
    if (uErr) {
      console.error('updateUser', uErr);
      return json({ error: 'Não foi possível redefinir a senha. Tente novamente.' }, 500);
    }

    await admin.from('profiles').update({ must_change_password: true }).eq('user_id', profile.user_id);

    return json({ ok: true, email: cleanEmail, password: tempPass });
  } catch (e) {
    console.error(e);
    return json({ error: 'Erro inesperado.' }, 500);
  }
});

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}
