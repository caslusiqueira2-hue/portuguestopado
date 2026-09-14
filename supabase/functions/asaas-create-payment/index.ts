// Asaas - Create payment (PIX, CARD, BOLETO)
// Public endpoint: validates user input; does NOT require Supabase auth.
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

const ASAAS_API_KEY = Deno.env.get("ASAAS_API_KEY")!;
const ASAAS_BASE_URL = "https://api.asaas.com/v3";

const PLAN_PRICES: Record<string, number> = {
  basico: 29.9,
  completo: 59.9,
};
const PLAN_NAMES: Record<string, string> = {
  basico: "Plataforma AURA - Plano Básico (IFRN)",
  completo: "Plataforma AURA - Plano Completo (IFRN)",
};

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
);

function onlyDigits(s: string) {
  return (s || "").replace(/\D+/g, "");
}

async function asaas(path: string, init: RequestInit = {}) {
  const res = await fetch(`${ASAAS_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      "access_token": ASAAS_API_KEY,
      "User-Agent": "PlataformaAURA/1.0",
      ...(init.headers || {}),
    },
  });
  const text = await res.text();
  let json: any = null;
  try { json = text ? JSON.parse(text) : null; } catch { /* ignore */ }
  return { ok: res.ok, status: res.status, json, text };
}

async function findOrCreateCustomer(opts: {
  name: string; email: string; cpf: string; phone?: string; userId?: string | null;
}) {
  // 1. If we have a userId and a stored customer, reuse
  if (opts.userId) {
    const { data: prof } = await supabase
      .from("profiles")
      .select("asaas_customer_id")
      .eq("user_id", opts.userId)
      .maybeSingle();
    if (prof?.asaas_customer_id) return prof.asaas_customer_id as string;
  }
  // 2. Search by CPF (avoids duplicates)
  const cpf = onlyDigits(opts.cpf);
  const search = await asaas(`/customers?cpfCnpj=${cpf}`, { method: "GET" });
  if (search.ok && search.json?.data?.length) {
    return search.json.data[0].id as string;
  }
  // 3. Create (tolerate invalid phone by retrying without it)
  const phoneDigits = opts.phone ? onlyDigits(opts.phone) : "";
  const basePayload: any = {
    name: opts.name,
    email: opts.email,
    cpfCnpj: cpf,
    notificationDisabled: false,
  };
  if (phoneDigits.length === 10 || phoneDigits.length === 11) {
    basePayload.mobilePhone = phoneDigits;
  }
  let created = await asaas(`/customers`, {
    method: "POST",
    body: JSON.stringify(basePayload),
  });
  if (!created.ok && /mobilePhone|celular/i.test(created.text)) {
    delete basePayload.mobilePhone;
    created = await asaas(`/customers`, {
      method: "POST",
      body: JSON.stringify(basePayload),
    });
  }
  if (!created.ok) throw new Error(`Asaas customer error: ${created.text}`);
  return created.json.id as string;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const body = await req.json();
    const planType = String(body.planType || "completo").toLowerCase();
    const method = String(body.method || "PIX").toUpperCase(); // PIX | CREDIT_CARD | BOLETO
    const name = String(body.userName || "").trim();
    const email = String(body.userEmail || "").trim().toLowerCase();
    const cpf = onlyDigits(String(body.userCpf || ""));
    const phone = body.userPhone ? String(body.userPhone) : undefined;
    const userId = body.userId || null;

    if (!PLAN_PRICES[planType]) {
      return new Response(JSON.stringify({ error: "Plano inválido" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!name || !email || cpf.length < 11) {
      return new Response(JSON.stringify({ error: "Nome, e-mail e CPF são obrigatórios" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!["PIX", "CREDIT_CARD", "BOLETO"].includes(method)) {
      return new Response(JSON.stringify({ error: "Método inválido" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const value = PLAN_PRICES[planType];
    const description = PLAN_NAMES[planType];
    const customerId = await findOrCreateCustomer({ name, email, cpf, phone, userId });

    // Build payment payload
    const today = new Date();
    const due = new Date(today.getTime() + 3 * 86400000); // +3 days
    const dueDate = due.toISOString().slice(0, 10);

    const paymentBody: any = {
      customer: customerId,
      billingType: method,
      value,
      dueDate,
      description,
      externalReference: JSON.stringify({ planType, userId }),
    };

    if (method === "CREDIT_CARD") {
      if (!body.creditCard || !body.creditCardHolderInfo) {
        return new Response(JSON.stringify({ error: "Dados do cartão obrigatórios" }), {
          status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      paymentBody.creditCard = body.creditCard;
      paymentBody.creditCardHolderInfo = body.creditCardHolderInfo;
      paymentBody.remoteIp = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "127.0.0.1";
    }

    const charge = await asaas(`/payments`, {
      method: "POST",
      body: JSON.stringify(paymentBody),
    });
    if (!charge.ok) {
      console.error("Asaas charge error", charge.text);
      const errMsg = charge.json?.errors?.[0]?.description || "Erro ao criar cobrança";
      return new Response(JSON.stringify({ error: errMsg }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const paymentId = charge.json.id as string;

    // Method-specific extras
    let pixQrCode: string | null = null;
    let pixPayload: string | null = null;
    let bankSlipUrl: string | null = charge.json.bankSlipUrl || null;
    const invoiceUrl: string | null = charge.json.invoiceUrl || null;

    if (method === "PIX") {
      const qr = await asaas(`/payments/${paymentId}/pixQrCode`, { method: "GET" });
      if (qr.ok) {
        pixQrCode = qr.json.encodedImage || null;
        pixPayload = qr.json.payload || null;
      }
    }

    // Persist payment record (pending)
    await supabase.from("payments").upsert({
      user_id: userId,
      customer_name: name,
      customer_email: email,
      customer_cpf: cpf,
      asaas_customer_id: customerId,
      asaas_payment_id: paymentId,
      transaction_id: paymentId,
      product_name: description,
      plan_type: planType,
      amount: value,
      status: String(charge.json.status || "PENDING").toUpperCase(),
      payment_method: method,
      due_date: dueDate,
      invoice_url: invoiceUrl,
      bank_slip_url: bankSlipUrl,
      pix_qr_code: pixQrCode,
      pix_payload: pixPayload,
      raw_payload: charge.json,
    }, { onConflict: "asaas_payment_id" });

    return new Response(JSON.stringify({
      id: paymentId,
      status: charge.json.status,
      method,
      value,
      invoice_url: invoiceUrl,
      bank_slip_url: bankSlipUrl,
      pix_qr_code_base64: pixQrCode,
      pix_payload: pixPayload,
      due_date: dueDate,
    }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
  } catch (e: any) {
    console.error("create-payment error", e);
    return new Response(JSON.stringify({ error: e?.message || "Erro interno" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
