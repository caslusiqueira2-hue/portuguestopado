import { createClient } from "npm:@supabase/supabase-js@2";
export class RequestError extends Error {
  status: number; retryAfter?: string;
  constructor(status: number, message: string, retryAfter?: string) { super(message); this.status=status; this.retryAfter=retryAfter; }
}
export function errorResponse(error: unknown, cors: Record<string,string>) {
  const known=error instanceof RequestError;
  if (!known) console.error("AURA request failed", error instanceof Error ? error.name : "Unexpected");
  return new Response(JSON.stringify({error: known ? error.message : "Não foi possível concluir a solicitação. Tente novamente."}), {
    status: known ? error.status : 500, headers: {...cors,"Content-Type":"application/json",...(known && error.retryAfter ? {"Retry-After":error.retryAfter} : {})}
  });
}
export async function authenticate(req: Request) {
  if (req.method!=="POST") throw new RequestError(405,"Método inválido.");
  const token=(req.headers.get("authorization")||"").match(/^Bearer\s+(\S+)$/i)?.[1];
  if (!token) throw new RequestError(401,"Entre na sua conta novamente.");
  const url=Deno.env.get("SUPABASE_URL"), secret=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !secret) throw new RequestError(503,"Serviço temporariamente indisponível.");
  const admin=createClient(url,secret,{auth:{persistSession:false,autoRefreshToken:false}});
  // getUser verifies the caller's identity against Supabase Auth; never trust a user ID in the body.
  const {data,error}=await admin.auth.getUser(token);
  if (error || !data.user) throw new RequestError(401,"Sessão inválida. Entre novamente.");
  return {admin,userId:data.user.id};
}
export async function readJson(req: Request, maxBytes:number) {
  // Stream with a hard ceiling, including chunked requests.
  const declared=Number(req.headers.get("content-length")||0);
  if (declared>maxBytes) throw new RequestError(413,"Arquivo ou texto muito grande.");
  if (!req.body) throw new RequestError(400,"Envie os dados do formulário.");
  const reader=req.body.getReader(); let size=0; const decoder=new TextDecoder(); let text="";
  try {
    while(true) { const {done,value}=await reader.read(); if(done) break; size+=value.byteLength;
      if(size>maxBytes){await reader.cancel();throw new RequestError(413,"Arquivo ou texto muito grande.");}
      text+=decoder.decode(value,{stream:true});
    }
    text+=decoder.decode();
    const body=JSON.parse(text);
    if (!body || typeof body!=="object" || Array.isArray(body)) throw new Error("invalid body");
    return body;
  } catch(e){if(e instanceof RequestError)throw e;throw new RequestError(400,"Dados inválidos.");}
  finally {reader.releaseLock();}
}
export async function reserveAI(admin:any,userId:string,feature:"essay"|"quiz"|"routine") {
  const {data,error}=await admin.rpc("aura_reserve_ai",{_uid:userId,_feature:feature});
  if(error) { console.error("AI quota RPC failed",error.code); throw new RequestError(503,"Serviço temporariamente indisponível."); }
  if(!data?.allowed){
    if(data?.reason==="daily")throw new RequestError(429,"Limite diário de utilização atingido. Volte amanhã.");
    if(data?.reason==="busy")throw new RequestError(429,"Muitos alunos utilizando a IA. Tentaremos novamente em instantes.","60");
    throw new RequestError(403,"Este recurso exige acesso ativo ao plano completo.");
  }
}
