import { cookies } from "next/headers";
import { after, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { getServerSupabase } from "@/lib/supabase-server";

// Apaga a sessão deste navegador e redireciona na hora. A revogação no Supabase
// roda depois da resposta, para ninguém esperar por ela nem ficar preso se falhar.
export async function POST(request: Request) {
  const supabase = await getServerSupabase();
  const { data } = await supabase.auth.getSession();

  const cookieStore = await cookies();
  for (const { name } of cookieStore.getAll()) {
    if (name.startsWith("sb-")) cookieStore.delete(name);
  }

  const token = data.session?.access_token;
  if (token) {
    after(async () => {
      const { error } = await supabaseAdmin.auth.admin.signOut(token);
      if (error) console.error("Falha ao revogar a sessão no logout:", error.message);
    });
  }

  return NextResponse.redirect(new URL("/login", request.url), 303);
}
