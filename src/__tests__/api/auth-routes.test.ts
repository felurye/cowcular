// @vitest-environment node
import { existsSync } from "node:fs";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST as login } from "@/app/api/auth/login/route";
import { POST as register } from "@/app/api/auth/register/route";

const m = vi.hoisted(() => ({
  profile: vi.fn(),
  insert: vi.fn(),
  signIn: vi.fn(),
  signUp: vi.fn(),
}));

vi.mock("@/lib/supabase-admin", () => ({
  supabaseAdmin: {
    from: () => ({
      select: () => ({
        eq: (_column: string, value: string) => ({ maybeSingle: () => m.profile(value) }),
      }),
      insert: m.insert,
    }),
  },
}));
vi.mock("@/lib/supabase-server", () => ({
  getServerSupabase: async () => ({
    auth: { signInWithPassword: m.signIn, signUp: m.signUp },
  }),
}));

const EMAIL = "ana@exemplo.test";
const send = async (route: (r: Request) => Promise<Response>, body: unknown) => {
  const res = await route(
    new Request("http://localhost/api", { method: "POST", body: JSON.stringify(body) }),
  );
  return { status: res.status, text: await res.text() };
};

beforeEach(() => {
  vi.resetAllMocks();
  m.profile.mockResolvedValue({ data: null, error: null });
  m.insert.mockResolvedValue({ error: null });
  m.signIn.mockResolvedValue({ error: null });
  m.signUp.mockResolvedValue({
    data: { user: { id: "id-novo", email: EMAIL, identities: [{}] } },
    error: null,
  });
});

describe("login por username", () => {
  const body = { username: "Ana", password: "senha-de-teste" };

  it("entra sem devolver o e-mail", async () => {
    m.profile.mockResolvedValue({ data: { email: EMAIL }, error: null });
    const res = await send(login, body);
    expect(res.status).toBe(200);
    expect(res.text).not.toContain(EMAIL);
    expect(m.profile).toHaveBeenCalledWith("ana");
    expect(m.signIn).toHaveBeenCalledWith({ email: EMAIL, password: body.password });
  });

  it("responde igual para username inexistente e senha errada", async () => {
    const unknown = await send(login, body);
    expect(m.signIn).not.toHaveBeenCalled();
    m.profile.mockResolvedValue({ data: { email: EMAIL }, error: null });
    m.signIn.mockResolvedValue({ error: { code: "invalid_credentials", status: 400 } });
    const wrong = await send(login, body);
    expect(unknown.status).toBe(401);
    expect(wrong).toEqual(unknown);
  });

  it("exige senha e avisa sobre e-mail não confirmado", async () => {
    expect((await send(login, { username: "ana" })).status).toBe(400);
    m.profile.mockResolvedValue({ data: { email: EMAIL }, error: null });
    m.signIn.mockResolvedValue({ error: { code: "email_not_confirmed", status: 400 } });
    const res = await send(login, body);
    expect(res.status).toBe(403);
    expect(res.text).not.toContain(EMAIL);
  });

  it("a rota que revelava o e-mail não existe mais", () => {
    expect(existsSync("src/app/api/auth/lookup-email/route.ts")).toBe(false);
  });
});

describe("cadastro", () => {
  const body = { username: "Ana_1", name: "Ana", email: EMAIL, password: "senha-de-teste" };

  it("ignora id enviado pelo cliente e usa o da conta criada", async () => {
    const res = await send(register, { ...body, authId: "id-de-outra-pessoa" });
    expect(res.status).toBe(200);
    expect(m.insert).toHaveBeenCalledWith(
      expect.objectContaining({ id: "id-novo", username: "ana_1", email: EMAIL }),
    );
  });

  it("não cria conta quando o username já existe", async () => {
    m.profile.mockResolvedValue({ data: { id: "x" }, error: null });
    expect((await send(register, body)).status).toBe(409);
    expect(m.signUp).not.toHaveBeenCalled();
  });

  it("não cria perfil para e-mail já cadastrado nem quando o cadastro falha", async () => {
    m.signUp.mockResolvedValue({ data: { user: { id: "ficticio", identities: [] } }, error: null });
    expect((await send(register, body)).status).toBe(409);
    m.signUp.mockResolvedValue({ data: { user: null }, error: { message: "x", status: 429 } });
    expect((await send(register, body)).status).toBe(429);
    expect(m.insert).not.toHaveBeenCalled();
  });

  it("recusa dados inválidos no servidor", async () => {
    for (const bad of [{ username: "a b" }, { name: " " }, { email: "x" }, { password: "curta" }])
      expect((await send(register, { ...body, ...bad })).status).toBe(400);
    expect(m.signUp).not.toHaveBeenCalled();
  });

  it("não substitui perfil existente", async () => {
    m.insert.mockResolvedValue({ error: { code: "23505" } });
    expect((await send(register, body)).status).toBe(409);
  });
});
