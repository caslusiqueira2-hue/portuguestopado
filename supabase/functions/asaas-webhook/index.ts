// Asaas webhook receiver
// Validates token via header "asaas-access-token" (configured in Asaas panel)
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

const WEBHOOK_TOKEN = Deno.env.get("ASAAS_WEBHOOK_TOKEN")!;
const PLAN_FROM_AMOUNT = (v: number): string => (v >= 50 ? "completo" : "basico");

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
);

const APPROVED_EVENTS = new Set([
  "PAYMENT_CONFIRMED",
  "PAYMENT_RECEIVED",
  "PAYMENT_RECEIVED_IN_CASH",
]);

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405, headers: corsHeaders });
  }

  // Token validation (Asaas sends it back as "asaas-access-token")
  const token = req.headers.get("asaas-access-token") || req.headers.get("asaas-token");
  if (!token || token !== WEBHOOK_TOKEN) {
    console.warn("Invalid webhook token");
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  let payload: any;
  try { payload = await req.json(); } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON" }), {
      status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const event = String(payload?.event || "").toUpperCase();
  const p = payload?.payment || {};
  const paymentId = p?.id;
  if (!paymentId) {
    return new Response(JSON.stringify({ ok: true, ignored: "no_payment_id" }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const status = String(p?.status || "").toUpperCase();
  const value = Number(p?.value || 0);
  const method = String(p?.billingType || "").toUpperCase();
  const customerId = p?.customer;
  const paymentDate = p?.paymentDate || p?.confirmedDate || null;
  let planType: string | null = null;
  let userIdFromRef: string | null = null;
  try {
    const ext = p?.externalReference ? JSON.parse(p.externalReference) : null;
    planType = ext?.planType ?? null;
    userIdFromRef = ext?.userId ?? null;
  } catch { /* ignore */ }
  if (!planType) planType = PLAN_FROM_AMOUNT(value);

  // Update payment row (idempotent via asaas_payment_id unique)
  const { data: existing } = await supabase
    .from("payments")
    .select("id, user_id, customer_email, customer_name, customer_cpf")
    .eq("asaas_payment_id", paymentId)
    .maybeSingle();

  const baseUpdate: any = {
    status,
    payment_method: method,
    payment_date: paymentDate ? new Date(paymentDate).toISOString() : null,
    asaas_payment_id: paymentId,
    asaas_customer_id: customerId,
    amount: value,
    raw_payload: payload,
  };

  if (existing) {
    await supabase.from("payments").update(baseUpdate).eq("id", existing.id);
  } else {
    await supabase.from("payments").insert({
      ...baseUpdate,
      transaction_id: paymentId,
      plan_type: planType,
    });
  }

  // Approved? Activate user
  const isApproved = APPROVED_EVENTS.has(event) || ["CONFIRMED", "RECEIVED"].includes(status);
  if (isApproved) {
    // Resolve user: by externalReference or by customer email lookup
    let userId = userIdFromRef || existing?.user_id || null;
    const email = (existing?.customer_email || "").toLowerCase();

    if (!userId && email) {
      // Look up by email in profiles
      const { data: byProfile } = await supabase
        .from("profiles").select("user_id").eq("email", email).maybeSingle();
      userId = byProfile?.user_id || null;

      if (!userId) {
        // Create auth user
        const cpfDigits = String(existing?.customer_cpf || "").replace(/\D/g, "");
        const tempPassword = cpfDigits.length >= 6 ? cpfDigits.slice(0, 6) : crypto.randomUUID().slice(0, 10);
        const { data: created, error: cErr } = await supabase.auth.admin.createUser({
          email,
          password: tempPassword,
          email_confirm: true,
          user_metadata: { full_name: existing?.customer_name || "" },
        });
        if (cErr) console.error("createUser err", cErr);
        userId = created?.user?.id || null;
      }
    }

    if (userId) {
      const expires = new Date();
      expires.setFullYear(expires.getFullYear() + 1);
      await supabase.from("profiles").upsert({
        user_id: userId,
        email,
        full_name: existing?.customer_name || null,
        cpf: existing?.customer_cpf || null,
        plan: planType,
        role: "student",
        subscription_status: "active",
        is_active: true,
        expires_at: expires.toISOString(),
        asaas_customer_id: customerId,
        must_change_password: true,
      }, { onConflict: "user_id" });

      // Link payment to user
      await supabase.from("payments").update({ user_id: userId })
        .eq("asaas_payment_id", paymentId);
    }
  } else if (["OVERDUE", "REFUNDED", "CHARGEBACK_REQUESTED", "REFUND_REQUESTED"].includes(status)) {
    // Revoke access on chargeback/refund
    const { data: pay } = await supabase
      .from("payments").select("user_id").eq("asaas_payment_id", paymentId).maybeSingle();
    if (pay?.user_id && ["REFUNDED", "CHARGEBACK_REQUESTED"].includes(status)) {
      await supabase.from("profiles").update({
        is_active: false,
        subscription_status: "inactive",
      }).eq("user_id", pay.user_id);
    }
  }

  return new Response(JSON.stringify({ ok: true, event, status }), {
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
});
