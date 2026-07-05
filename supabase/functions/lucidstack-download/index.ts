// Verifies a paid Stripe Checkout session and returns signed download URLs
// for the purchased LucidStack products. Deployed with --no-verify-jwt;
// access is gated by possession of a valid paid session_id.
import { createClient } from "npm:@supabase/supabase-js@2";

const BUCKET = "lucidstack-products";
const SIGNED_URL_TTL_SECONDS = 60 * 60 * 24; // 24h

// Stripe price ID -> deliverable file(s) in the bucket
const PRICE_TO_FILES: Record<string, { name: string; file: string }[]> = {
  price_1TphEyKvOUgwU6EMLslkWS0D: [{ name: "Agent Skill Pack: Sales", file: "sales-outreach-agent.zip" }],
  price_1TphEzKvOUgwU6EMxj6dGdIu: [{ name: "Agent Skill Pack: Content", file: "content-pipeline-agent.zip" }],
  price_1TphF0KvOUgwU6EMQzqNW7T2: [{ name: "Agent Skill Pack: Code Review", file: "code-review-agent.zip" }],
  price_1TphF1KvOUgwU6EMAB2EUjDL: [{ name: "Agent Skill Pack: Support", file: "customer-support-agent.zip" }],
  price_1TphF2KvOUgwU6EMSJsUopnU: [{ name: "Agent Skill Pack: SEO", file: "seo-research-agent.zip" }],
  price_1TphF3KvOUgwU6EMnsB2CvGP: [{ name: "Agent Skill Packs — Complete Bundle", file: "agent-skill-packs-bundle.zip" }],
  price_1TphF4KvOUgwU6EM9693Z39C: [{ name: "The OpenClaw Masterclass", file: "openclaw-masterclass.zip" }],
  price_1TphF5KvOUgwU6EMZ8ihJRrT: [{ name: "Agent Persona Pack", file: "persona-pack.zip" }],
  price_1TphF6KvOUgwU6EMXncqFaGq: [{ name: "Claude Code Prompt Library", file: "prompt-library.zip" }],
};

const ALLOWED_ORIGINS = new Set([
  "https://lucidstack.ai",
  "https://www.lucidstack.ai",
  "http://localhost:8080",
  "http://localhost:5173",
]);

function corsHeaders(origin: string | null): Record<string, string> {
  return {
    "Access-Control-Allow-Origin": origin && ALLOWED_ORIGINS.has(origin) ? origin : "https://lucidstack.ai",
    "Access-Control-Allow-Headers": "content-type",
    "Content-Type": "application/json",
  };
}

Deno.serve(async (req) => {
  const headers = corsHeaders(req.headers.get("origin"));
  if (req.method === "OPTIONS") return new Response("ok", { headers });

  const sessionId = new URL(req.url).searchParams.get("session_id") ?? "";
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) {
    return new Response(JSON.stringify({ error: "invalid_session" }), { status: 400, headers });
  }

  try {
    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY")!;
    const res = await fetch(
      `https://api.stripe.com/v1/checkout/sessions/${sessionId}?expand[]=line_items`,
      { headers: { Authorization: `Bearer ${stripeKey}` } },
    );
    const session = await res.json();
    if (!res.ok || session.payment_status !== "paid") {
      return new Response(JSON.stringify({ error: "not_paid" }), { status: 403, headers });
    }

    const deliverables = (session.line_items?.data ?? [])
      .flatMap((item: { price?: { id?: string } }) => PRICE_TO_FILES[item.price?.id ?? ""] ?? []);
    if (deliverables.length === 0) {
      return new Response(JSON.stringify({ error: "no_products" }), { status: 404, headers });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );
    const products = [];
    for (const d of deliverables) {
      const { data, error } = await supabase.storage
        .from(BUCKET)
        .createSignedUrl(d.file, SIGNED_URL_TTL_SECONDS, { download: true });
      if (error) throw error;
      products.push({ name: d.name, url: data.signedUrl });
    }

    return new Response(JSON.stringify({ products }), { headers });
  } catch (err) {
    console.error("lucidstack-download error:", err);
    return new Response(JSON.stringify({ error: "server_error" }), { status: 500, headers });
  }
});
