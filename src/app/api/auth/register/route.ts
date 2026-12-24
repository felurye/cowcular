import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { getServerSupabase } from "@/lib/supabase-server";

const registerSchema = z.object({
  username: z
    .string()
    .regex(/^[a-zA-Z0-9_]+$/, "Username deve conter apenas letras, números e underscores."),
  name: z.string().trim().min(1, "Nome obrigatório."),
  email: z.string().trim().email("E-mail inválido."),
  password: z.string().min(8, "A senha deve ter pelo menos 8 caracteres."),
});

// A conta é criada aqui, e o id do perfil vem do Supabase: com confirmação
// de e-mail ainda não há sessão que prove de quem é um id enviado pelo cliente.
export async function POST(request: Request) {
  const parsed = registerSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    const error = parsed.error.issues[0]?.message ?? "Dados incompletos";
    return NextResponse.json({ error }, { status: 400 });
  }
  const { name, email, password } = parsed.data;
  const username = parsed.data.username.toLowerCase();

  // Antes de criar a conta, para não deixar conta sem perfil
  const { data: taken, error: checkError } = await supabaseAdmin
    .from("profiles")
    .select("id")
    .eq("username", username)
    .maybeSingle();
  if (checkError) return NextResponse.json({ error: "Erro ao criar perfil." }, { status: 500 });
  if (taken) return NextResponse.json({ error: "Username já em uso" }, { status: 409 });

  const supabase = await getServerSupabase();
  const { data, error: signUpError } = await supabase.auth.signUp({ email, password });
  if (signUpError) {
    const status = signUpError.status === 429 ? 429 : 400;
    return NextResponse.json({ error: signUpError.message }, { status });
  }
  // E-mail já confirmado: o Supabase devolve um usuário fictício, sem identidades
  if (!data.user?.identities?.length) {
    return NextResponse.json({ error: "E-mail já em uso." }, { status: 409 });
  }

  const { error } = await supabaseAdmin.from("profiles").insert({
    id: data.user.id,
    username,
    name,
    email: data.user.email ?? email,
    default_currency: "BRL",
  });
  // 23505 = unique_violation: username tomado neste instante ou conta que já tem perfil
  if (error?.code === "23505") {
    return NextResponse.json({ error: "Username ou e-mail já em uso." }, { status: 409 });
  }
  if (error) return NextResponse.json({ error: "Erro ao criar perfil." }, { status: 500 });

  return NextResponse.json({ ok: true });
}
