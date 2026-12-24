import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SplitDemo } from "@/components/split-demo";
import { GroupTypeIcon } from "@/lib/group-icons";

export const metadata: Metadata = {
  title: "Cowcular: as contas da casa, divididas do jeito de vocês",
  description:
    "Lancem as contas da casa, escolham quanto cada um paga e vejam quem passa quanto para quem. Também serve para viagem, churrasco e vaquinha.",
};

const STEPS = [
  {
    title: "Lancem as contas",
    text: "Cada um registra o que pagou. O aluguel entra como recorrente, e a geladeira nova entra parcelada.",
  },
  {
    title: "Escolham a divisão",
    text: "Meio a meio, 60/40 ou outra proporção. Cada conta pode ter a sua.",
  },
  {
    title: "Confirmem o repasse",
    text: "Quem paga marca no app. O repasse só fica quitado quando quem recebe confirma.",
  },
];

const MONTH = [
  {
    title: "A fatura ainda não chegou",
    text: "Lance a conta de água com valor zero e preencha quando ela chegar.",
  },
  {
    title: "Ficou para o mês que vem",
    text: "Adie a conta. Ela continua ligada ao mês de origem.",
  },
  {
    title: "O mês acabou",
    text: "Feche você mesmo ou deixe fechar sozinho quando não restar conta em aberto.",
  },
  {
    title: "Quanto foi em outubro?",
    text: "O total de cada mês fechado fica no histórico. Os relatórios separam os gastos por categoria.",
  },
];

const EVENTS = [
  { type: "TRIP", label: "Viagem" },
  { type: "BBQ", label: "Churrasco" },
  { type: "GIFT", label: "Presente" },
  { type: "FUNDRAISER", label: "Vaquinha" },
];

const QUESTIONS = [
  {
    title: "O Cowcular mexe no meu dinheiro?",
    text: "Não. Vocês fazem o Pix por onde preferirem e registram aqui. O app não se conecta a bancos.",
  },
  {
    title: "A outra pessoa precisa ter conta?",
    text: "Na casa, sim, para ver as contas e confirmar os repasses. Em um evento, você pode incluir alguém só pelo nome.",
  },
  {
    title: "Precisa instalar?",
    text: "Não. Ele abre no navegador do celular e do computador.",
  },
];

const wrap = "mx-auto w-full max-w-[1120px] px-[var(--gutter)]";
const heading =
  "m-0 text-[28px] leading-[1.12] font-extrabold tracking-[-0.02em] text-balance sm:text-[36px]";
const button =
  "inline-flex min-h-12 items-center rounded-[11px] px-6 text-[16px] no-underline transition-[filter,transform] duration-[120ms] hover:brightness-[0.96] active:scale-[0.97] motion-reduce:active:scale-100";
const primary = `${button} bg-amber font-bold text-on-amber shadow-[var(--shadow-button)]`;

export default function Home() {
  return (
    <div className="min-h-screen bg-bg text-[16px] leading-[1.55] text-ink">
      <header className={`${wrap} flex items-center justify-between py-5`}>
        <span className="flex items-center gap-2.5 font-[family-name:var(--font-display)] text-[24px] font-extrabold tracking-[-0.02em]">
          <Image src="/logo.svg" width={36} height={36} alt="" priority />
          <span>
            cow<span className="text-amber-deep">cular</span>
          </span>
        </span>
        <Link
          href="/login"
          className="inline-flex min-h-11 items-center rounded-[11px] border-[1.5px] border-line-strong px-5 text-[15px] font-semibold text-ink no-underline transition-colors hover:bg-surface"
        >
          Entrar
        </Link>
      </header>

      <main>
        <div
          className={`${wrap} grid items-center gap-10 pt-8 pb-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pt-14 lg:pb-28`}
        >
          <div>
            <h1 className="m-0 text-[clamp(38px,6vw,62px)] leading-[1.03] font-extrabold tracking-[-0.03em] text-balance">
              As contas da casa, divididas do jeito de vocês.
            </h1>
            <p className="mt-5 mb-8 max-w-[46ch] text-[18px] text-ink-soft">
              Lancem o aluguel, o mercado e a luz e escolham quanto cada um paga. O Cowcular calcula
              quem passa quanto para quem.
            </p>
            <Link href="/register" className={primary}>
              Criar minha conta
            </Link>
          </div>
          <SplitDemo />
        </div>

        <section className="border-y border-line bg-surface py-16 sm:py-20">
          <div className={wrap}>
            <h2 className={heading}>Do aluguel ao acerto</h2>
            <ol className="mt-10 mb-0 grid list-none gap-9 p-0 md:grid-cols-3 md:gap-10">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <span
                    aria-hidden="true"
                    className="font-[family-name:var(--font-display)] text-[40px] leading-none font-extrabold text-amber-deep"
                  >
                    {i + 1}
                  </span>
                  <h3 className="mt-3 mb-1.5 text-[20px] font-extrabold tracking-[-0.01em]">
                    {s.title}
                  </h3>
                  <p className="m-0 max-w-[38ch] text-ink-soft">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`${wrap} grid gap-8 py-20 sm:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-16`}>
          <div>
            <h2 className={heading}>Todo mês tem um imprevisto</h2>
            <p className="mt-4 mb-0 max-w-[40ch] text-ink-soft">
              O Lar é o grupo da casa. Ele acompanha o mês do primeiro boleto até o fechamento.
            </p>
          </div>
          <dl className="m-0">
            {MONTH.map((m) => (
              <div
                key={m.title}
                className="border-t border-line py-5 first:border-t-0 first:pt-0 sm:grid sm:grid-cols-[1fr_1.5fr] sm:gap-6"
              >
                <dt className="font-bold">{m.title}</dt>
                <dd className="m-0 mt-1 text-ink-soft sm:mt-0">{m.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="bg-surface-2 py-16 sm:py-20">
          <div className={`${wrap} grid items-center gap-9 lg:grid-cols-[1.2fr_1fr] lg:gap-16`}>
            <div>
              <h2 className={heading}>E quando a conta sai de casa</h2>
              <p className="mt-4 mb-0 max-w-[52ch] text-ink-soft">
                Crie um grupo só para o evento e convide por link ou código. Dá para dividir cada
                conta entre quem participou: quem não comeu a batata frita não paga por ela.
              </p>
            </div>
            <ul className="m-0 grid list-none grid-cols-2 gap-x-6 gap-y-5 p-0">
              {EVENTS.map((e) => (
                <li key={e.type} className="flex items-center gap-3 text-[18px] font-bold">
                  <GroupTypeIcon type="EVENT" eventType={e.type} size={26} />
                  {e.label}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${wrap} py-20 sm:py-24`}>
          <h2 className={heading}>Antes de começar</h2>
          <dl className="mt-9 mb-0 grid gap-8 md:grid-cols-3 md:gap-10">
            {QUESTIONS.map((q) => (
              <div key={q.title}>
                <dt className="text-[18px] font-bold">{q.title}</dt>
                <dd className="m-0 mt-2 max-w-[42ch] text-ink-soft">{q.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="border-t border-line bg-surface py-16 text-center sm:py-20">
          <div className={wrap}>
            <h2 className={heading}>Vamos cowcular isso?</h2>
            <p className="mx-auto mt-3 mb-7 max-w-[44ch] text-ink-soft">
              Crie a conta, abra o Lar de vocês e mande o convite.
            </p>
            <Link href="/register" className={primary}>
              Criar minha conta
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
