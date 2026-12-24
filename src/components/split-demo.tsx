"use client";

import { useState } from "react";

const BILLS = [
  { title: "Aluguel", amount: 2000, paidBy: "Ana" },
  { title: "Mercado", amount: 900, paidBy: "Bruno" },
  { title: "Luz", amount: 180, paidBy: "Ana" },
];

const money = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function SplitDemo() {
  const [ana, setAna] = useState(60);
  const total = BILLS.reduce((s, b) => s + b.amount, 0);
  const paidByAna = BILLS.reduce((s, b) => s + (b.paidBy === "Ana" ? b.amount : 0), 0);
  // Positivo: Ana pagou além da parte dela e tem a receber
  const balance = paidByAna - (total * ana) / 100;

  return (
    <section
      aria-label="Exemplo de divisão"
      className="rounded-[18px] border border-line bg-surface p-5 shadow-[var(--shadow-panel)] sm:p-7"
    >
      <h2 className="m-0 text-[20px] font-extrabold tracking-[-0.01em]">
        Um mês na casa de Ana e Bruno
      </h2>
      <p className="mt-1 mb-4 text-[14px] text-ink-soft">
        Exemplo. Arraste para mudar a parte de cada um.
      </p>

      <ul className="m-0 list-none p-0">
        {BILLS.map((b) => (
          <li
            key={b.title}
            className="flex items-baseline justify-between gap-4 border-t border-line py-3"
          >
            <span>
              <span className="block text-[15px] font-semibold">{b.title}</span>
              <span className="text-[13.5px] text-ink-soft">{b.paidBy} pagou</span>
            </span>
            <span className="text-[15px] font-semibold tabular-nums">{money(b.amount)}</span>
          </li>
        ))}
      </ul>

      <div className="border-t border-line pt-4">
        <div className="flex justify-between text-[15px] font-bold tabular-nums" aria-hidden="true">
          <span>Ana {ana}%</span>
          <span>Bruno {100 - ana}%</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={ana}
          onChange={(e) => setAna(Number(e.target.value))}
          aria-label="Parte da Ana nas contas"
          aria-valuetext={`Ana ${ana}%, Bruno ${100 - ana}%`}
          className="my-1 block h-11 w-full cursor-pointer accent-amber-deep"
        />
      </div>

      <output className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-[13px] bg-surface-alt px-4 py-3.5">
        <span className="text-[15px] font-semibold">
          {balance > 0 ? "Bruno passa para Ana" : "Ana passa para Bruno"}
        </span>
        <span className="font-[family-name:var(--font-display)] text-[28px] leading-none font-extrabold tabular-nums">
          {money(Math.abs(balance))}
        </span>
      </output>
    </section>
  );
}
