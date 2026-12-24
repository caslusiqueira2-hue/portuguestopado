import { supabase } from "../integrations/supabase/client.ts";
// Use a verified user session, never the public project key as bearer identity.
// A bounded retry is only used for rejected (not started) gateway-capacity requests.
export async function callAI(name,payload) {
  const {data:{session}}=await supabase.auth.getSession();
  if(!session?.access_token) throw new Error("Entre na sua conta novamente.");
  const url=`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/${name}`;
  const request=()=>fetch(url,{method:"POST",headers:{"Content-Type":"application/json","apikey":import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,"Authorization":`Bearer ${session.access_token}`},body:JSON.stringify(payload)});
  let response=await request();
  const wait=Number(response.headers.get("retry-after"));
  if(response.status===429 && Number.isFinite(wait) && wait>0 && wait<=60){
    await new Promise(resolve=>setTimeout(resolve,wait*1000+Math.floor(Math.random()*3000)));
    response=await request();
  }
  return response;
}
