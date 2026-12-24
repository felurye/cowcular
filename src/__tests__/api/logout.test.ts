// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";
import { POST } from "@/app/api/auth/logout/route";

const m = vi.hoisted(() => ({
  jar: new Set<string>(),
  after: vi.fn(),
  getSession: vi.fn(),
  revoke: vi.fn(),
}));

vi.mock("next/headers", () => ({
  cookies: async () => ({
    getAll: () => [...m.jar].map((name) => ({ name, value: "x" })),
    delete: (name: string) => m.jar.delete(name),
  }),
}));
vi.mock("next/server", async (original) => ({
  ...(await original<typeof import("next/server")>()),
  after: m.after,
}));
vi.mock("@/lib/supabase-admin", () => ({
  supabaseAdmin: { auth: { admin: { signOut: m.revoke } } },
}));
vi.mock("@/lib/supabase-server", () => ({
  getServerSupabase: async () => ({ auth: { getSession: m.getSession } }),
}));

const logout = () => POST(new Request("http://localhost/api/auth/logout", { method: "POST" }));

beforeEach(() => {
  vi.resetAllMocks();
  m.jar = new Set(["sb-x-auth-token.0", "sb-x-auth-token.1", "outro"]);
  m.getSession.mockResolvedValue({ data: { session: { access_token: "token" } } });
  m.revoke.mockResolvedValue({ error: null });
});

it("apaga a sessão e redireciona antes de revogar no Supabase", async () => {
  const res = await logout();
  expect(res.status).toBe(303);
  expect(res.headers.get("location")).toBe("http://localhost/login");
  expect([...m.jar]).toEqual(["outro"]);
  expect(m.revoke).not.toHaveBeenCalled();

  await m.after.mock.calls[0][0]();
  expect(m.revoke).toHaveBeenCalledWith("token");
});

it("também sai quando não há sessão válida", async () => {
  m.getSession.mockResolvedValue({ data: { session: null } });
  expect((await logout()).status).toBe(303);
  expect([...m.jar]).toEqual(["outro"]);
  expect(m.after).not.toHaveBeenCalled();
});
