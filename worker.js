const PACKAGES = {
  basic: { name: "FreelanceFlow Basic website package", amount: 3900, description: "Basic website package - one-time payment, VAT included" },
  professional: { name: "FreelanceFlow Professional website package", amount: 19900, description: "Professional website package - one-time payment, VAT included" },
  premium: { name: "FreelanceFlow Premium website package", amount: 29900, description: "Premium website package - one-time payment, VAT included" }
};

const ALLOWED_ORIGINS = new Set(["https://freelanceflow.eu", "https://www.freelanceflow.eu"]);

async function createCheckout(request, env) {
  if (!env.STRIPE_SECRET_KEY) {
    return Response.json({ error: "Payment service is not configured." }, { status: 503 });
  }

  const origin = request.headers.get("Origin");
  if (!origin || !ALLOWED_ORIGINS.has(origin)) {
    return Response.json({ error: "Origin not allowed." }, { status: 403 });
  }

  let body;
  try { body = await request.json(); } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const selected = PACKAGES[body.package];
  if (!selected) return Response.json({ error: "Unknown website package." }, { status: 400 });

  const form = new URLSearchParams();
  form.set("mode", "payment");
  form.set("managed_payments[enabled]", "false");
  form.set("success_url", "https://freelanceflow.eu/?betaling=gelukt&session_id={CHECKOUT_SESSION_ID}#payment-options");
  form.set("cancel_url", "https://freelanceflow.eu/?betaling=geannuleerd#payment-options");
  form.set("locale", "auto");
  form.set("billing_address_collection", "required");
  form.append("allowed_payment_method_types[0]", "card");
  form.append("allowed_payment_method_types[1]", "bancontact");
  form.set("line_items[0][quantity]", "1");
  form.set("line_items[0][price_data][currency]", "eur");
  form.set("line_items[0][price_data][unit_amount]", String(selected.amount));
  form.set("line_items[0][price_data][tax_behavior]", "inclusive");
  form.set("line_items[0][price_data][product_data][name]", selected.name);
  form.set("line_items[0][price_data][product_data][description]", selected.description);
  form.set("metadata[package]", body.package);
  form.set("metadata[brand]", "FreelanceFlow");

  let stripeResponse;
  try {
    stripeResponse = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + env.STRIPE_SECRET_KEY,
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: form.toString()
    });
  } catch {
    return Response.json({ error: "Could not reach Stripe." }, { status: 502 });
  }

  const result = await stripeResponse.json();
  if (!stripeResponse.ok) {
    const stripeError = result && result.error ? result.error : {};
    const diagnostic = {
      type: stripeError.type || "unknown",
      code: stripeError.code || null,
      param: stripeError.param || null,
      message: stripeError.message || "Stripe rejected the Checkout Session request.",
      request_id: stripeResponse.headers.get("request-id") || null
    };
    console.error("Stripe Checkout rejected request", JSON.stringify(diagnostic));
    return Response.json({
      error: "Stripe Checkout rejected the request.",
      stripe_error: diagnostic
    }, {
      status: 502,
      headers: { "Cache-Control": "no-store" }
    });
  }

  return Response.json({ url: result.url }, { headers: { "Cache-Control": "no-store" } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/create-checkout-session") {
      if (request.method !== "POST") {
        return Response.json({ error: "Method not allowed." }, { status: 405, headers: { Allow: "POST" } });
      }
      return createCheckout(request, env);
    }
    return env.ASSETS.fetch(request);
  }
};
