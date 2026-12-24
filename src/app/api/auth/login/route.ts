import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { getServerSupabase } from "@/lib/supabase-server";

const loginSchema = z.object({ username: z.string().min(1), password: z.string().min(1) });

// Login por username acontece aqui para o e-mail da conta nunca sair do
// servidor. Username inexistente e senha errada dão a mesma resposta.
export async function POST(request: Request) {
  const parsed = loginSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Dados incompletos" }, { status: 400 });
  const { username, password } = parsed.data;

  const denied = () =>
    NextResponse.json({ error: "Username ou senha inválidos." }, { status: 401 });

  const { data: profile } = await supabaseAdmin
    .from("profiles")
    .select("email")
    .eq("username", username.toLowerCase())
    .maybeSingle();
  if (!profile) return denied();

  const supabase = await getServerSupabase();
  const { error } = await supabase.auth.signInWithPassword({ email: profile.email, password });
  if (error?.code === "email_not_confirmed") {
    return NextResponse.json({ error: "Confirme seu e-mail antes de entrar." }, { status: 403 });
  }
  if (error?.status === 429) {
    return NextResponse.json(
      { error: "Muitas tentativas. Aguarde alguns minutos." },
      { status: 429 },
    );
  }
  if (error) return denied();

  return NextResponse.json({ ok: true });
}
