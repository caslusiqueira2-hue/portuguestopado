import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const MERCADO_PAGO_ACCESS_TOKEN = Deno.env.get("MERCADO_PAGO_ACCESS_TOKEN");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const url = new URL(req.url);
  const path = url.pathname;

  try {
    // ══════════════════════════════════════════════════
    // WEBHOOK HANDLER
    // ══════════════════════════════════════════════════
    if (path.endsWith("/webhook")) {
      const body = await req.json();
      console.log("Webhook received:", body);

      // Handle payment events
      if (body.type === "payment" || (body.action && body.action.startsWith("payment."))) {
        const paymentId = body.data?.id || body.resource?.split("/").pop();
        
        if (!paymentId) {
          console.error("Payment ID not found in webhook body");
          return new Response("No Payment ID", { status: 400 });
        }

        // Fetch payment details from Mercado Pago to ensure security and up-to-date data
        const mpResponse = await fetch(`https://api.mercadopago.com/v1/payments/${paymentId}`, {
          headers: {
            Authorization: `Bearer ${MERCADO_PAGO_ACCESS_TOKEN}`,
          },
        });

        if (mpResponse.ok) {
          const paymentData = await mpResponse.json();
          console.log("Payment Details from MP:", paymentData);

          const status = paymentData.status;
          const externalReference = paymentData.external_reference;
          
          let userId = null;
          let planType = null;

          if (externalReference && externalReference.includes(":")) {
            [userId, planType] = externalReference.split(":");
            if (userId === "guest") userId = null;
          }

          // Fetch the payment record from our DB to get guest info if needed
          const { data: dbPayment, error: fetchError } = await supabase
            .from("payments")
            .select("*")
            .eq("transaction_id", paymentId.toString())
            .maybeSingle();

          if (fetchError) console.error("Error fetching payment record:", fetchError);
          
          if (dbPayment) {
            planType = dbPayment.plan_type;
            if (!userId) userId = dbPayment.user_id;
          }

          // Record or update payment record
          const { error: paymentError } = await supabase
            .from("payments")
            .upsert({
              transaction_id: paymentId.toString(),
              user_id: userId,
              amount: paymentData.transaction_amount,
              status: status,
              plan_type: planType,
              payment_method: "pix",
              updated_at: new Date().toISOString(),
            }, { onConflict: "transaction_id" });

          if (paymentError) console.error("Error updating payment record:", paymentError);

          // If payment is approved, activate the user's plan
          if (status === "approved" && planType) {
            // Handle guest user (no userId yet)
            if (!userId && dbPayment?.customer_email) {
              console.log("Processing guest payment for:", dbPayment.customer_email);
              
              // 1. Check if user already exists with this email
              const { data: existingUsers, error: searchError } = await supabase.auth.admin.listUsers();
              if (searchError) console.error("Error searching for user:", searchError);
              
              const existingUser = existingUsers?.users.find(u => u.email === dbPayment.customer_email);
              
              if (existingUser) {
                userId = existingUser.id;
              } else {
                // 2. Create and invite user (this sends an email with login link)
                const { data: invitedUser, error: inviteError } = await supabase.auth.admin.inviteUserByEmail(dbPayment.customer_email, {
                  data: { 
                    full_name: dbPayment.customer_name || "",
                    plan_to_activate: planType 
                  }
                });

                if (inviteError) {
                  console.error("Error inviting user:", inviteError);
                } else if (invitedUser?.user) {
                  userId = invitedUser.user.id;
                  console.log("User invited successfully:", userId);
                }
              }

              // Update the payment record with the new userId
              if (userId) {
                await supabase
                  .from("payments")
                  .update({ user_id: userId })
                  .eq("transaction_id", paymentId.toString());
              }
            }

            if (userId) {
              // Ensure profile exists (it might not for new invited users)
              const { data: profile, error: profileCheckError } = await supabase
                .from("profiles")
                .select("id")
                .eq("user_id", userId)
                .maybeSingle();

              if (!profile) {
                await supabase.from("profiles").insert({
                  user_id: userId,
                  display_name: dbPayment?.customer_name || "",
                  plan: planType,
                  is_active: true
                });
              } else {
                const { error: profileError } = await supabase
                  .from("profiles")
                  .update({ 
                    plan: planType,
                    is_active: true,
                    updated_at: new Date().toISOString()
                  })
                  .eq("user_id", userId);

                if (profileError) console.error("Error updating profile plan:", profileError);
              }
            }
          }
        } else {
          console.error("Failed to fetch payment details from MP:", await mpResponse.text());
        }
      }

      return new Response(JSON.stringify({ received: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      });
    }

    // ══════════════════════════════════════════════════
    // CREATE PIX PAYMENT
    // ══════════════════════════════════════════════════
    if (path.endsWith("/create-pix-payment")) {
      const { planType, userId, userEmail, userName } = await req.json();

      const plans = {
        basico: { title: "Plano Básico - Português Topado", price: 19.90 },
        completo: { title: "Plano Completo - Português Topado", price: 59.90 },
      };

      const selectedPlan = plans[planType];
      if (!selectedPlan) {
        return new Response(JSON.stringify({ error: "Plano inválido" }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      // Generate a unique idempotency key
      const idempotencyKey = crypto.randomUUID();

      const paymentPayload = {
        transaction_amount: selectedPlan.price,
        description: selectedPlan.title,
        payment_method_id: "pix",
        payer: {
          email: userEmail || "guest@portuguestopado.com.br",
          first_name: userName || "Aluno",
        },
        external_reference: userId ? `${userId}:${planType}` : `guest:${planType}`,
        notification_url: `${SUPABASE_URL}/functions/v1/mercado-pago/webhook`,
      };

      const mpResponse = await fetch("https://api.mercadopago.com/v1/payments", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${MERCADO_PAGO_ACCESS_TOKEN}`,
          "Content-Type": "application/json",
          "X-Idempotency-Key": idempotencyKey,
        },
        body: JSON.stringify(paymentPayload),
      });

      const mpData = await mpResponse.json();

      if (!mpResponse.ok) {
        console.error("MP Error Details:", JSON.stringify(mpData, null, 2));
        const errorMessage = mpData.message || "Erro ao criar pagamento PIX no Mercado Pago";
        const errorDetail = mpData.cause?.[0]?.description || "";
        
        return new Response(JSON.stringify({ 
          error: errorMessage, 
          details: errorDetail,
          code: mpData.error || "unknown"
        }), {
          status: mpResponse.status,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      // Record pending payment in database
      await supabase.from("payments").insert({
        transaction_id: mpData.id.toString(),
        user_id: userId || null,
        amount: selectedPlan.price,
        status: "pending",
        plan_type: planType,
        payment_method: "pix",
        customer_email: userEmail,
        customer_name: userName,
      });

      return new Response(JSON.stringify({
        id: mpData.id,
        qr_code: mpData.point_of_interaction.transaction_data.qr_code,
        qr_code_base64: mpData.point_of_interaction.transaction_data.qr_code_base64,
        status: mpData.status,
      }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      });
    }

    return new Response(JSON.stringify({ error: "Not Found" }), {
      status: 404,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Function error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});