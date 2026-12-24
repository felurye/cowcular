// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";

type Row = Record<string, unknown>;

const db = vi.hoisted(() => ({
  userId: "",
  tables: {} as Record<string, Record<string, unknown>[]>,
  writes: [] as string[],
}));

// Imita só o que as rotas usam do cliente do Supabase
vi.mock("@/lib/supabase-admin", () => ({
  supabaseAdmin: {
    rpc: async () => ({ data: null, error: null }),
    from(table: string) {
      const filters: ((r: Row) => boolean)[] = [];
      let write: "insert" | "update" | "delete" | null = null;
      let payload: Row | Row[] = {};
      const run = () => {
        if (write === "insert") {
          db.writes.push(`insert ${table}`);
          return [{ id: "novo", ...(Array.isArray(payload) ? payload[0] : payload) }];
        }
        const rows = (db.tables[table] ?? []).filter((r) => filters.every((f) => f(r)));
        if (write) db.writes.push(`${write} ${table}`);
        if (write === "update") for (const r of rows) Object.assign(r, payload);
        return rows;
      };
      const single = async () => {
        const data = run()[0] ?? null;
        return { data, error: data ? null : { message: "não encontrado" } };
      };
      const where = (f: (r: Row) => boolean) => {
        filters.push(f);
        return query;
      };
      const same = () => query;
      const set = (w: typeof write) => (p?: Row | Row[]) => {
        write = w;
        payload = p ?? {};
        return query;
      };
      const query: Record<string, unknown> = {
        eq: (c: string, v: unknown) => where((r) => r[c] === v),
        is: (c: string, v: unknown) => where((r) => (r[c] ?? null) === v),
        in: (c: string, v: unknown[]) => where((r) => v.includes(r[c])),
        insert: set("insert"),
        update: set("update"),
        delete: set("delete"),
        single,
        maybeSingle: single,
        // biome-ignore lint/suspicious/noThenProperty: o cliente real também é "thenable"
        then: (ok: (v: unknown) => unknown) =>
          Promise.resolve({ data: run(), error: null }).then(ok),
      };
      for (const m of ["select", "order", "range", "limit", "or", "not", "contains", "gte", "lt"])
        query[m] = same;
      return query;
    },
  },
}));

vi.mock("@/lib/supabase-server", () => ({
  getServerSupabase: async () => ({
    auth: { getUser: async () => ({ data: { user: db.userId ? { id: db.userId } : null } }) },
  }),
}));

const G1 = "11111111-1111-4111-8111-111111111111";
const M = (n: number) => `22222222-2222-4222-8222-22222222222${n}`;
const NOW = "2026-12-01T00:00:00Z";

beforeEach(() => {
  db.writes = [];
  db.tables = {
    group_members: [
      { id: M(1), group_id: G1, user_id: "ana", left_at: null },
      { id: M(2), group_id: G1, user_id: "bruno", left_at: null },
      { id: M(3), group_id: G1, user_id: "saiu", left_at: NOW },
      { id: M(4), group_id: G1, user_id: null, left_at: null },
      { id: M(5), group_id: G1, user_id: "caio", left_at: null },
      { id: M(9), group_id: "outro", user_id: "estranha", left_at: null },
    ],
    groups: [
      { id: G1, name: "Casa", status: "ACTIVE", type: "HOME", members: [], deleted_at: null },
    ],
    accounts: [
      { id: "aberta", group_id: G1, status: "OPEN", due_date: null, amount: 10 },
      { id: "paga", group_id: G1, status: "PAID", due_date: null, amount: 10 },
      { id: "sem-grupo", group_id: null, status: "OPEN", due_date: null, amount: 10 },
    ],
    categories: [{ id: "cat", group_id: G1, is_system: false }],
    category_budgets: [{ id: "orc", group_id: G1, month: 12, year: 2026 }],
    transfers: [],
  };
  db.tables.groups[0].members = db.tables.group_members.filter((m) => m.group_id === G1);
});

const req = (method: string, body?: unknown, qs = "") =>
  new Request(`http://localhost/api${qs}`, {
    method,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
const ctx = (id: string) => ({ params: Promise.resolve({ id }) });

const newAccount = (paidBy = M(1), other = M(2)) => ({
  title: "Luz",
  amount: 100,
  groupId: G1,
  paidByMemberId: paidBy,
  splits: [
    { memberId: M(1), percentage: 60 },
    { memberId: other, percentage: 40 },
  ],
});

const q = `?groupId=${G1}`;
const budget = { groupId: G1, categoryId: "cat", month: 12, year: 2026, limitAmount: 5 };
const routes: [string, () => Promise<Response>][] = [
  [
    "GET accounts",
    async () => (await import("@/app/api/accounts/route")).GET(req("GET", undefined, q)),
  ],
  [
    "POST accounts",
    async () => (await import("@/app/api/accounts/route")).POST(req("POST", newAccount())),
  ],
  [
    "PATCH accounts/[id]",
    async () =>
      (await import("@/app/api/accounts/[id]/route")).PATCH(
        req("PATCH", { title: "x" }),
        ctx("aberta"),
      ),
  ],
  [
    "DELETE accounts/[id]",
    async () =>
      (await import("@/app/api/accounts/[id]/route")).DELETE(req("DELETE"), ctx("aberta")),
  ],
  [
    "mark-paid",
    async () =>
      (await import("@/app/api/accounts/[id]/mark-paid/route")).POST(req("POST"), ctx("aberta")),
  ],
  [
    "unmark-paid",
    async () =>
      (await import("@/app/api/accounts/[id]/unmark-paid/route")).POST(req("POST"), ctx("paga")),
  ],
  [
    "defer",
    async () =>
      (await import("@/app/api/accounts/[id]/defer/route")).POST(req("POST", {}), ctx("aberta")),
  ],
  [
    "GET balances",
    async () => (await import("@/app/api/balances/route")).GET(req("GET", undefined, q)),
  ],
  [
    "GET balances/preview",
    async () => (await import("@/app/api/balances/preview/route")).GET(req("GET", undefined, q)),
  ],
  [
    "GET transfers",
    async () => (await import("@/app/api/transfers/route")).GET(req("GET", undefined, q)),
  ],
  [
    "GET categories",
    async () => (await import("@/app/api/categories/route")).GET(req("GET", undefined, q)),
  ],
  [
    "POST categories",
    async () =>
      (await import("@/app/api/categories/route")).POST(req("POST", { name: "Pet", groupId: G1 })),
  ],
  [
    "DELETE categories/[id]",
    async () => (await import("@/app/api/categories/[id]/route")).DELETE(req("DELETE"), ctx("cat")),
  ],
  [
    "GET category-budgets",
    async () => (await import("@/app/api/category-budgets/route")).GET(req("GET", undefined, q)),
  ],
  [
    "POST category-budgets",
    async () => (await import("@/app/api/category-budgets/route")).POST(req("POST", budget)),
  ],
  [
    "PATCH category-budgets/[id]",
    async () =>
      (await import("@/app/api/category-budgets/[id]/route")).PATCH(
        req("PATCH", { limitAmount: 5 }),
        ctx("orc"),
      ),
  ],
  [
    "DELETE category-budgets/[id]",
    async () =>
      (await import("@/app/api/category-budgets/[id]/route")).DELETE(req("DELETE"), ctx("orc")),
  ],
  [
    "GET groups/[id]",
    async () => (await import("@/app/api/groups/[id]/route")).GET(req("GET"), ctx(G1)),
  ],
];

describe.each(routes)("%s", (_name, call) => {
  it("aceita membro ativo", async () => {
    db.userId = "bruno";
    expect((await call()).status).toBeLessThan(300);
  });

  it.each([
    ["quem não é do grupo", "estranha", 403],
    ["quem já saiu", "saiu", 403],
    ["quem não fez login", "", 401],
  ])("recusa %s sem gravar nada", async (_who, userId, status) => {
    db.userId = userId;
    expect((await call()).status).toBe(status);
    expect(db.writes).toEqual([]);
  });
});

describe("contas", () => {
  it("recusa conta sem grupo", async () => {
    db.userId = "ana";
    const { POST } = await import("@/app/api/accounts/[id]/mark-paid/route");
    expect((await POST(req("POST"), ctx("sem-grupo"))).status).toBe(403);
  });

  it("recusa pagador ou participante de outro grupo", async () => {
    db.userId = "ana";
    const { POST } = await import("@/app/api/accounts/route");
    const { PATCH } = await import("@/app/api/accounts/[id]/route");
    expect((await POST(req("POST", newAccount(M(9))))).status).toBe(400);
    expect((await POST(req("POST", newAccount(M(1), M(9))))).status).toBe(400);
    expect((await PATCH(req("PATCH", { paidByMemberId: M(9) }), ctx("aberta"))).status).toBe(400);
    expect(db.writes).toEqual([]);
  });

  it("permite editar conta antiga que cita quem já saiu", async () => {
    db.userId = "ana";
    const { PATCH } = await import("@/app/api/accounts/[id]/route");
    const splits = [{ memberId: M(3), percentage: 100 }];
    expect((await PATCH(req("PATCH", { splits }), ctx("aberta"))).status).toBe(200);
  });
});

describe("repasses", () => {
  const act = async (
    route: "confirm" | "mark-paid",
    userId: string,
    from: string | null,
    to: string | null,
    status = "PENDING",
  ) => {
    db.userId = userId;
    db.tables.transfers = [
      { id: "t", group_id: G1, status, from_member: { user_id: from }, to_member: { user_id: to } },
    ];
    const { POST } =
      route === "confirm"
        ? await import("@/app/api/transfers/[id]/confirm/route")
        : await import("@/app/api/transfers/[id]/mark-paid/route");
    const res = await POST(req("POST"), ctx("t"));
    return [res.status, db.tables.transfers[0].status];
  };

  it("só quem recebe confirma", async () => {
    const waiting = "AWAITING_CONFIRMATION";
    expect(await act("confirm", "ana", "bruno", "ana", waiting)).toEqual([200, "CONFIRMED"]);
    expect(await act("confirm", "ana", "bruno", "ana")).toEqual([200, "CONFIRMED"]);
    for (const other of ["bruno", "caio", "estranha"])
      expect(await act("confirm", other, "bruno", "ana", waiting)).toEqual([403, waiting]);
  });

  it("só quem paga marca como pago", async () => {
    expect(await act("mark-paid", "bruno", "bruno", "ana")).toEqual([200, "AWAITING_CONFIRMATION"]);
    for (const other of ["ana", "caio", "estranha"])
      expect(await act("mark-paid", other, "bruno", "ana")).toEqual([403, "PENDING"]);
  });

  it("quem saiu do grupo ainda resolve os próprios repasses", async () => {
    expect(await act("mark-paid", "saiu", "saiu", "ana")).toEqual([200, "AWAITING_CONFIRMATION"]);
    expect(await act("confirm", "saiu", "ana", "saiu")).toEqual([200, "CONFIRMED"]);
  });

  it("membro ativo registra por participante externo", async () => {
    expect(await act("confirm", "caio", "ana", null)).toEqual([200, "CONFIRMED"]);
    expect(await act("mark-paid", "caio", null, "ana")).toEqual([200, "AWAITING_CONFIRMATION"]);
    expect(await act("confirm", "estranha", "ana", null)).toEqual([403, "PENDING"]);
    expect(await act("confirm", "saiu", "ana", null)).toEqual([403, "PENDING"]);
  });

  it("não altera repasse já resolvido", async () => {
    expect(await act("confirm", "ana", "bruno", "ana", "OFFSET")).toEqual([409, "OFFSET"]);
    expect(await act("mark-paid", "bruno", "bruno", "ana", "CONFIRMED")).toEqual([
      409,
      "CONFIRMED",
    ]);
  });
});
