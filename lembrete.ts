import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";
const env = (k: string) => Deno.env.get(k)!;
Deno.serve(async (req) => {
  if (req.headers.get("x-cron") !== env("CRON_SECRET")) return new Response("negado", { status: 401 });
  const db = createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"));
  webpush.setVapidDetails("mailto:" + env("CONTATO"), env("VAPID_PUBLIC"), env("VAPID_PRIVATE"));
  const amanha = new Date(Date.now() - 3 * 36e5 + 864e5).toISOString().slice(0, 10);
  const { data: t } = await db.from("treinos").select("texto").eq("data", amanha).maybeSingle();
  if (!t) return new Response("sem treino");
  const { data, error } = await db.from("inscricoes").select("endpoint,sub,perfis!inner(status)").eq("perfis.status", "ok");
  if (error) return new Response(error.message, { status: 500 });
  await Promise.all(data.map((i) => webpush.sendNotification(i.sub, "Treino de amanhã: " + t.texto.slice(0, 150))
    .catch(async (e) => { if ([404, 410].includes(e.statusCode)) await db.from("inscricoes").delete().eq("endpoint", i.endpoint); })));
  return new Response("ok");
});
