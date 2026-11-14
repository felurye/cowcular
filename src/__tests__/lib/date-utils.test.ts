import { describe, expect, it } from "vitest";
import { fmtDate, fmtDateShort, parseLocalDate } from "@/lib/date-utils";

describe("parseLocalDate", () => {
  it("preserva o dia de uma data YYYY-MM-DD sem deslocar por timezone", () => {
    const d = parseLocalDate("2026-01-15");
    expect(d.getFullYear()).toBe(2026);
    expect(d.getMonth()).toBe(0);
    expect(d.getDate()).toBe(15);
  });

  it("ignora um sufixo de horário (timestamp) se presente", () => {
    const d = parseLocalDate("2026-01-15T00:00:00.000Z");
    expect(d.getFullYear()).toBe(2026);
    expect(d.getMonth()).toBe(0);
    expect(d.getDate()).toBe(15);
  });

  it("não cruza o mês para datas no primeiro dia do mês", () => {
    const d = parseLocalDate("2026-02-01");
    expect(d.getMonth()).toBe(1);
    expect(d.getFullYear()).toBe(2026);
  });

  it("não cruza o ano para datas no primeiro dia do ano", () => {
    const d = parseLocalDate("2026-01-01");
    expect(d.getMonth()).toBe(0);
    expect(d.getFullYear()).toBe(2026);
  });

  it("lida corretamente com o último dia do mês/ano", () => {
    const d = parseLocalDate("2025-12-31");
    expect(d.getMonth()).toBe(11);
    expect(d.getDate()).toBe(31);
    expect(d.getFullYear()).toBe(2025);
  });
});

describe("fmtDate", () => {
  it("retorna '-' para null", () => {
    expect(fmtDate(null)).toBe("-");
  });

  it("formata no padrão pt-BR (DD/MM/YYYY) sem deslocar o dia", () => {
    expect(fmtDate("2026-01-15")).toBe("15/01/2026");
  });

  it("formata corretamente datas no início do mês", () => {
    expect(fmtDate("2026-02-01")).toBe("01/02/2026");
  });

  it("ignora o sufixo de horário quando presente", () => {
    expect(fmtDate("2026-01-15T00:00:00.000Z")).toBe("15/01/2026");
  });
});

describe("fmtDateShort", () => {
  it("retorna string vazia para null", () => {
    expect(fmtDateShort(null)).toBe("");
  });

  it("formata com dia e mês abreviado sem deslocar o dia", () => {
    const result = fmtDateShort("2026-01-15");
    expect(result).toContain("15");
    expect(result.toLowerCase()).toContain("jan");
  });

  it("não cruza o mês para datas no início do mês", () => {
    const result = fmtDateShort("2026-03-01");
    expect(result).toContain("01");
    expect(result.toLowerCase()).toContain("mar");
  });
});
