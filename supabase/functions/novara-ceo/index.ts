import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "GET") return json({ error: "method_not_allowed" }, 405);

  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) return json({ error: "unauthorized" }, 401);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseKey = Deno.env.get("SUPABASE_ANON_KEY") ?? Deno.env.get("SUPABASE_PUBLISHABLE_KEY");
  if (!supabaseUrl || !supabaseKey) return json({ error: "server_configuration_missing" }, 500);

  const supabase = createClient(supabaseUrl, supabaseKey, {
    global: { headers: { Authorization: authHeader } },
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) return json({ error: "invalid_session" }, 401);

  const [{ data: profile, error: profileError }, { data: agents, error: agentsError }] =
    await Promise.all([
      supabase.from("novara_profiles").select("display_name, role").eq("user_id", userData.user.id).maybeSingle(),
      supabase.from("novara_agents").select("id, slug, name, department_slug, specialty, objective, status").order("name"),
    ]);

  if (profileError || agentsError) return json({ error: "data_access_failed" }, 500);

  return json({
    service: "NOVARA CEO API",
    version: "0.1.0",
    authenticated: true,
    user: { id: userData.user.id, email: userData.user.email ?? null },
    profile: profile ?? { role: "member", display_name: null },
    agents: agents ?? [],
    orchestration: {
      status: "not_configured",
      message: "A execução de agentes por IA será ativada após configurar o fornecedor de modelos e as permissões administrativas.",
    },
    human_approval_required: true,
  });
});