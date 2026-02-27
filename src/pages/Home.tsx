import DashboardLayout from "../layout/DashboardLayout";
import { users } from "../mocks/users";
import type { Asset, Movement } from "../types";
import { formatAsset, formatBRL, formatDateBR } from "../utils/format";
import { useAppStore } from "../store/appstoree";

function sumMovements(list: Movement[], type: "DEPOSIT" | "WITHDRAW") {
  return list
    .filter((m) => m.type === type && m.asset === "BRL")
    .reduce((acc, m) => acc + m.amount, 0);
}

function isConvert(m: Movement) {
  return !!m.note && m.note.toLowerCase().includes("convers");
}

/** ✅ label mais claro */
function typeLabel(m: Movement) {
  if (isConvert(m)) return m.type === "DEPOSIT" ? "Conversão (Entrada)" : "Conversão (Saída)";
  return m.type === "DEPOSIT" ? "Depósito" : "Saque";
}

/** ✅ pill (mobile) mais claro */
function typePillClass(m: Movement) {
  if (isConvert(m)) {
    return m.type === "DEPOSIT"
      ? "bg-indigo-50 text-indigo-700 border border-indigo-100"
      : "bg-violet-50 text-violet-700 border border-violet-100";
  }

  return m.type === "DEPOSIT"
    ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
    : "bg-rose-50 text-rose-700 border border-rose-100";
}

/** ✅ texto (desktop) mais claro */
function typeTextClass(m: Movement) {
  if (isConvert(m)) return m.type === "DEPOSIT" ? "text-indigo-600" : "text-violet-600";
  return m.type === "DEPOSIT" ? "text-emerald-600" : "text-rose-600";
}

function assetIcon(asset: Asset) {
  return asset === "BTC"
    ? "₿"
    : asset === "ETH"
    ? "Ξ"
    : asset === "USDT"
    ? "₮"
    : "R$";
}

function initials(name?: string) {
  const n = (name ?? "").trim();
  if (!n) return "U";
  const parts = n.split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase()).join("") || "U";
}

export default function Home() {
  const { movements, balances } = useAppStore();

  const lastMoves = [...movements]
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    .slice(0, 10);

  const totalDepositedBRL = sumMovements(movements, "DEPOSIT");
  const totalWithdrawBRL = sumMovements(movements, "WITHDRAW");
  const activeUsers = users.filter((u) => u.status === "ACTIVE").length;
  const volumeBRL = totalDepositedBRL - totalWithdrawBRL;

  const dist = [
    { asset: "BRL" as const, value: Math.max(0, balances.BRL) },
    { asset: "BTC" as const, value: Math.max(0, balances.BTC) },
    { asset: "ETH" as const, value: Math.max(0, balances.ETH) },
    { asset: "USDT" as const, value: Math.max(0, balances.USDT) },
  ];
  const distMax = Math.max(...dist.map((d) => d.value), 1);

  return (
    <DashboardLayout title="Dashboard">
      {/* HERO STRIP */}
      <section className="rounded-3xl border border-slate-200 bg-white shadow-sm p-4 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl font-semibold text-slate-900">
              Visão geral
            </h2>
            <p className="text-sm text-slate-500">
              Acompanhe volume, usuários e últimas movimentações em tempo real (mock).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              ⤒ Topo
            </button>
            <span className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
              Status: <span className="font-semibold text-slate-900">Online</span>
            </span>
          </div>
        </div>
      </section>

      {/* ================= CARDS ================= */}
      <section className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Total Depositado"
          value={formatBRL(totalDepositedBRL)}
          helper="Entradas em BRL"
          tone="good"
          icon="⬆️"
        />
        <KpiCard
          title="Total Sacado"
          value={formatBRL(totalWithdrawBRL)}
          helper="Saídas em BRL"
          tone="bad"
          icon="⬇️"
        />
        <KpiCard
          title="Usuários Ativos"
          value={`${activeUsers}`}
          helper="Status ACTIVE"
          tone="neutral"
          icon="👥"
        />
        <KpiCard
          title="Volume em BRL"
          value={formatBRL(volumeBRL)}
          helper="Depósitos - Saques"
          tone={volumeBRL >= 0 ? "good" : "bad"}
          icon="📊"
        />
      </section>

      {/* ================= GRID ================= */}
      <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* ===== Últimas Movimentações ===== */}
        <div className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4 sm:px-6">
            <div>
              <h2 className="text-base sm:text-lg font-semibold text-slate-900">
                Últimas Movimentações
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Últimos 10 registros ordenados por data
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-xs">
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-slate-600">
                Depósito
              </span>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-slate-600">
                Saque
              </span>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-slate-600">
                Conversão (Entrada/Saída)
              </span>
            </div>
          </div>

          {/* MOBILE: cards */}
          <div className="md:hidden p-4 sm:p-6 space-y-3">
            {lastMoves.map((m) => {
              const u = users.find((x) => x.id === m.userId);
              const icon = assetIcon(m.asset);
              const money =
                m.asset === "BRL"
                  ? formatBRL(m.amount)
                  : `${formatAsset(m.asset, m.amount)} ${m.asset}`;

              return (
                <div
                  key={m.id}
                  className="rounded-2xl border border-slate-200 p-4 hover:bg-slate-50/70 transition"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-10 w-10 rounded-2xl bg-slate-900 text-white grid place-items-center font-bold">
                        {initials(u?.name)}
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-900 truncate">
                          {u?.name ?? "Usuário"}
                        </div>
                        <div className="text-xs text-slate-500 truncate">
                          {u?.email ?? ""}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full ${typePillClass(
                        m
                      )}`}
                    >
                      {typeLabel(m)}
                    </span>
                  </div>

                  {m.note ? (
                    <div className="mt-2 text-xs text-slate-500 truncate">
                      {m.note}
                    </div>
                  ) : null}

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2">
                      <span className="h-9 w-9 rounded-2xl bg-slate-100 border border-slate-200 grid place-items-center">
                        {icon}
                      </span>
                      <span className="font-medium text-slate-900">{m.asset}</span>
                    </span>

                    <div className="text-right">
                      <div className="font-bold text-slate-900">{money}</div>
                      <div className="text-xs text-slate-500">
                        {formatDateBR(m.createdAt)}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* DESKTOP/TABLET: tabela */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-slate-500">
                <tr className="border-b border-slate-100">
                  <th className="text-left font-medium px-6 py-3">Usuário</th>
                  <th className="text-left font-medium px-6 py-3">Tipo</th>
                  <th className="text-left font-medium px-6 py-3">Ativo</th>
                  <th className="text-left font-medium px-6 py-3">Valor</th>
                  <th className="text-left font-medium px-6 py-3">Data</th>
                </tr>
              </thead>

              <tbody>
                {lastMoves.map((m) => {
                  const u = users.find((x) => x.id === m.userId);
                  const money =
                    m.asset === "BRL"
                      ? formatBRL(m.amount)
                      : `${formatAsset(m.asset, m.amount)} ${m.asset}`;

                  return (
                    <tr
                      key={m.id}
                      className="border-b border-slate-50 last:border-b-0 hover:bg-slate-50/70 transition"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-2xl bg-slate-900 text-white grid place-items-center font-bold">
                            {initials(u?.name)}
                          </div>
                          <div className="leading-5 min-w-0">
                            <div className="text-slate-900 font-semibold truncate">
                              {u?.name ?? "Usuário"}
                            </div>
                            <div className="text-slate-500 text-xs truncate">
                              {u?.email ?? ""}
                            </div>
                            {m.note ? (
                              <div className="text-xs text-slate-500 mt-1 truncate">
                                {m.note}
                              </div>
                            ) : null}
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-2">
                          <span
                            className={`h-2 w-2 rounded-full ${
                              isConvert(m)
                                ? m.type === "DEPOSIT"
                                  ? "bg-indigo-500"
                                  : "bg-violet-500"
                                : m.type === "DEPOSIT"
                                ? "bg-emerald-500"
                                : "bg-rose-500"
                            }`}
                          />
                          <span className={`font-semibold ${typeTextClass(m)}`}>
                            {typeLabel(m)}
                          </span>
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-2">
                          <span className="h-9 w-9 rounded-2xl bg-slate-100 border border-slate-200 grid place-items-center">
                            {assetIcon(m.asset)}
                          </span>
                          <span className="text-slate-900 font-medium">{m.asset}</span>
                        </span>
                      </td>

                      <td className="px-6 py-4 text-slate-900 font-semibold">
                        {money}
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        {formatDateBR(m.createdAt)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* ===== Saldos ===== */}
        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div className="border-b border-slate-100 px-4 py-4 sm:px-6">
            <h2 className="text-base sm:text-lg font-semibold text-slate-900">
              Saldos por Ativo
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Distribuição e valores atuais
            </p>
          </div>

          <div className="p-4 sm:p-6 space-y-5">
            <BalanceRow asset="BRL" value={formatBRL(balances.BRL)} />
            <BalanceRow asset="BTC" value={`${formatAsset("BTC", balances.BTC)} BTC`} />
            <BalanceRow asset="ETH" value={`${formatAsset("ETH", balances.ETH)} ETH`} />
            <BalanceRow asset="USDT" value={`${formatAsset("USDT", balances.USDT)} USDT`} />

            {/* mini distribution */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900">
                  Distribuição (visual)
                </h3>
                <span className="text-xs text-slate-500">
                  relativo ao maior saldo
                </span>
              </div>

              <div className="mt-3 space-y-2">
                {dist.map((d) => (
                  <div key={d.asset} className="flex items-center gap-3">
                    <div className="w-14 text-xs font-semibold text-slate-700">
                      {d.asset}
                    </div>
                    <div className="h-2 flex-1 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
                      <div
                        className="h-full rounded-full bg-slate-900/80"
                        style={{
                          width: `${Math.max(
                            6,
                            (d.value / distMax) * 100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                
               
              </div>
            </div>
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
}

function KpiCard({
  title,
  value,
  helper,
  tone,
  icon,
}: {
  title: string;
  value: string;
  helper?: string;
  tone: "good" | "bad" | "neutral";
  icon?: string;
}) {
  const toneRing =
    tone === "good"
      ? "ring-emerald-500/10"
      : tone === "bad"
      ? "ring-rose-500/10"
      : "ring-slate-500/10";

  const toneIcon =
    tone === "good"
      ? "bg-emerald-50 border-emerald-100 text-emerald-700"
      : tone === "bad"
      ? "bg-rose-50 border-rose-100 text-rose-700"
      : "bg-slate-50 border-slate-200 text-slate-700";

  
  const parts = value.split(" ");
  const currency = parts.length > 1 ? parts[0] : "";
  const numFull = parts.length > 1 ? parts.slice(1).join(" ") : value;
  const match = String(numFull).match(/^(.+)(,\d{2})$/);
  const numMain = match ? match[1] : numFull;
  const cents = match ? match[2] : "";

  return (
    <div className={`rounded-3xl border border-slate-200 bg-white shadow-sm p-4 sm:p-6 ring-1 ${toneRing}`}>
      {/* ✅ GRID = 2 colunas (texto / ícone). O ícone nunca “buga”. */}
      <div className="grid grid-cols-[1fr,auto] gap-3 items-start">
        <div className="min-w-0">
          <p className="text-slate-500 text-sm">{title}</p>

          {/* ✅ valor com espaço garantido e sem invadir o ícone */}
          <div className="mt-2 flex items-baseline gap-2 min-w-0">
            {currency ? (
              <span className="text-slate-900 font-extrabold text-2xl sm:text-3xl leading-none tabular-nums whitespace-nowrap">
                {currency}
              </span>
            ) : null}

            <span className="text-slate-900 font-extrabold text-2xl sm:text-3xl leading-none tabular-nums whitespace-nowrap">
              {numMain}
            </span>

            {cents ? (
  <span className="text-slate-900 font-extrabold text-2xl sm:text-3xl leading-none tabular-nums whitespace-nowrap">
    {cents}
  </span>
) : null}
          </div>

          {helper ? <p className="mt-2 text-xs text-slate-500">{helper}</p> : null}
        </div>

        {icon ? (
          <div className={`h-9 w-9 rounded-2xl border grid place-items-center shrink-0 ${toneIcon}`}>
            <span className="text-lg">{icon}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
function BalanceRow({ asset, value }: { asset: Asset; value: string }) {
  const icon =
    asset === "BTC" ? "₿" : asset === "ETH" ? "Ξ" : asset === "USDT" ? "₮" : "R$";

  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className="h-11 w-11 rounded-2xl bg-slate-100 border border-slate-200 grid place-items-center text-slate-800 shrink-0">
          {icon}
        </div>
        <div className="min-w-0">
          <div className="text-slate-900 font-semibold truncate">{asset}</div>
          <div className="text-xs text-slate-500 truncate">Saldo atual</div>
        </div>
      </div>
      <div className="text-slate-900 font-extrabold text-right break-words">
        {value}
      </div>
    </div>
  );
}