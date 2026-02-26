import DashboardLayout from "../layout/DashboardLayout";
import { users } from "../mocks/users";
import { movements } from "../mocks/movements";
import type { Asset, Movement } from "../types";
import { formatAsset, formatBRL, formatDateBR } from "../utils/format";

function sumMovements(list: Movement[], type: "DEPOSIT" | "WITHDRAW") {
  return list
    .filter((m) => m.type === type && m.asset === "BRL")
    .reduce((acc, m) => acc + m.amount, 0);
}

function calcBalances(list: Movement[]) {
  const assets: Asset[] = ["BRL", "BTC", "ETH", "USDT"];
  const bal: Record<Asset, number> = { BRL: 0, BTC: 0, ETH: 0, USDT: 0 };

  for (const m of list) {
    const sign = m.type === "DEPOSIT" ? 1 : -1;
    bal[m.asset] += sign * m.amount;
  }
  return bal;
}

export default function Home() {
  const lastMoves = [...movements]
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    .slice(0, 7);

  const totalDepositedBRL = sumMovements(movements, "DEPOSIT");
  const totalWithdrawBRL = sumMovements(movements, "WITHDRAW");
  const activeUsers = users.filter((u) => u.status === "ACTIVE").length;
  const volumeBRL = totalDepositedBRL - totalWithdrawBRL;
  const balances = calcBalances(movements);

  return (
    <DashboardLayout title="Dashboard">
      {/* Cards */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <Card title="Total Depositado" value={formatBRL(totalDepositedBRL)} badge="+12%" badgeTone="up" />
        <Card title="Total Sacado" value={formatBRL(totalWithdrawBRL)} badge="+8%" badgeTone="down" />
        <Card title="Usuários Ativos" value={`${activeUsers}`} icon="👥" />
        <Card title="Volume em BRL" value={formatBRL(volumeBRL)} />
      </section>

      {/* Grid principal */}
      <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Últimas movimentações */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <h2 className="text-slate-900 font-semibold text-lg">Últimas Movimentações</h2>
            <button className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-700 hover:bg-slate-50">
              Ver Tudo →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-slate-500">
                <tr className="border-b border-slate-100">
                  <th className="text-left font-medium px-5 py-3">Usuário</th>
                  <th className="text-left font-medium px-5 py-3">Tipo</th>
                  <th className="text-left font-medium px-5 py-3">Ativo</th>
                  <th className="text-left font-medium px-5 py-3">Valor</th>
                  <th className="text-left font-medium px-5 py-3">Data</th>
                </tr>
              </thead>
              <tbody>
                {lastMoves.map((m) => {
                  const u = users.find((x) => x.id === m.userId);
                  return (
                    <tr key={m.id} className="border-b border-slate-50 last:border-b-0">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-full bg-slate-200" />
                          <div className="leading-5">
                            <div className="text-slate-900 font-medium">{u?.name ?? "Usuário"}</div>
                            <div className="text-slate-500 text-xs">{u?.email ?? ""}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`font-semibold ${m.type === "DEPOSIT" ? "text-emerald-600" : "text-rose-600"}`}>
                          {m.type === "DEPOSIT" ? "Depósito" : "Saque"}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-2">
                          <span className="h-8 w-8 rounded-full bg-slate-100 border border-slate-200 grid place-items-center">
                            {m.asset === "BTC" ? "₿" : m.asset === "ETH" ? "Ξ" : m.asset === "USDT" ? "₮" : "R$"}
                          </span>
                          <span className="text-slate-900 font-medium">{m.asset}</span>
                        </span>
                      </td>
                      <td className="px-5 py-4 text-slate-900 font-medium">
                        {m.asset === "BRL" ? formatBRL(m.amount) : `${formatAsset(m.asset, m.amount)} ${m.asset}`}
                      </td>
                      <td className="px-5 py-4 text-slate-600">{formatDateBR(m.createdAt)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Saldos por ativo */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="px-5 py-4 border-b border-slate-100">
            <h2 className="text-slate-900 font-semibold text-lg">Saldos por Ativo</h2>
          </div>

          <div className="p-5 space-y-4">
            <BalanceRow asset="BRL" value={formatBRL(balances.BRL)} />
            <BalanceRow asset="BTC" value={`${formatAsset("BTC", balances.BTC)} BTC`} />
            <BalanceRow asset="ETH" value={`${formatAsset("ETH", balances.ETH)} ETH`} />
            <BalanceRow asset="USDT" value={`${formatAsset("USDT", balances.USDT)} USDT`} />
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
}

function Card({
  title, value, badge, badgeTone, icon,
}: {
  title: string; value: string; badge?: string; badgeTone?: "up" | "down"; icon?: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5">
      <div className="text-slate-500 text-sm">{title}</div>

      <div className="mt-2 flex items-center justify-between gap-3">
        <div className="text-slate-900 text-2xl font-bold">{value}</div>
        {icon ? (
          <div className="h-10 w-10 rounded-xl bg-blue-50 border border-blue-100 grid place-items-center">
            {icon}
          </div>
        ) : null}
      </div>

      {badge ? (
        <div className="mt-2">
          <span className={`text-sm font-semibold ${badgeTone === "down" ? "text-rose-600" : "text-emerald-600"}`}>
            {badge}
          </span>
        </div>
      ) : null}
    </div>
  );
}

function BalanceRow({ asset, value }: { asset: Asset; value: string }) {
  const icon = asset === "BTC" ? "₿" : asset === "ETH" ? "Ξ" : asset === "USDT" ? "₮" : "R$";
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-slate-100 border border-slate-200 grid place-items-center text-slate-700">
          {icon}
        </div>
        <div className="text-slate-900 font-semibold">{asset}</div>
      </div>
      <div className="text-slate-900 font-bold">{value}</div>
    </div>
  );
}