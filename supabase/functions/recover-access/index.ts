// Legacy CPF-based password reset is intentionally retired. Supabase Auth sends
// a time-limited email recovery link; never create or return temporary passwords.
Deno.serve((req) => {
  const headers={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Content-Type":"application/json"};
  if(req.method==="OPTIONS")return new Response(null,{headers});
  return new Response(JSON.stringify({error:"A recuperação de conta foi atualizada. Solicite o link de redefinição pelo e-mail na tela de login."}),{status:410,headers});
});
