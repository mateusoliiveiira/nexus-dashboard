import { useMemo, useState } from "react";
import DashboardLayout from "../layout/DashboardLayout";
import { users } from "../mocks/users";
import type { Asset } from "../types";
import { useAppStore } from "../store/appstoree";
import { formatAsset, formatBRL } from "../utils/format";

const ASSETS: Asset[] = ["BRL", "BTC", "ETH", "USDT"];

export default function Deposit() {
  const { deposit, balances } = useAppStore();

  const [userId, setUserId] = useState("");
  const [asset, setAsset] = useState<Asset>("BRL");
  const [amountRaw, setAmountRaw] = useState("");
  const [note, setNote] = useState("");

  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const balanceText = useMemo(() => {
    const v = balances[asset];
    return asset === "BRL" ? formatBRL(v) : `${formatAsset(asset, v)} ${asset}`;
  }, [balances, asset]);

  function parseAmount(input: string) {
    const normalized = input.replace(/\s/g, "").replace(",", ".");
    return Number(normalized);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);

    const amount = parseAmount(amountRaw);
    const res = deposit({ userId, asset, amount, note });

    if (res.ok) {
      setMsg({ type: "ok", text: res.message });
      setAmountRaw("");
      setNote("");
    } else {
      setMsg({ type: "err", text: res.message });
    }
  }

  return (
    <DashboardLayout title="Depósito">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Form */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-4 sm:p-5">
            <h2 className="text-slate-900 font-semibold text-base sm:text-lg">
              Novo Depósito
            </h2>
            <p className="text-slate-500 text-sm mt-1">
          
            </p>
          </div>

          <form className="p-4 sm:p-5 space-y-4" onSubmit={onSubmit}>
            {msg ? (
              <div
                className={`rounded-xl border px-4 py-3 text-sm ${
                  msg.type === "ok"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : "border-rose-200 bg-rose-50 text-rose-800"
                }`}
              >
                {msg.text}
              </div>
            ) : null}

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm text-slate-700">Usuário</label>
                <select
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-slate-400"
                >
                  <option value="">Selecione...</option>
                  {users.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({u.email})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm text-slate-700">Ativo</label>
                <select
                  value={asset}
                  onChange={(e) => setAsset(e.target.value as Asset)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-slate-400"
                >
                  {ASSETS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-sm text-slate-700">Valor</label>
              <input
                value={amountRaw}
                onChange={(e) => setAmountRaw(e.target.value)}
                placeholder={asset === "BRL" ? "Ex: 1500,00" : "Ex: 0.05"}
                inputMode="decimal"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 outline-none focus:border-slate-400"
              />
              <p className="text-xs text-slate-500 mt-1">
                Saldo atual do ativo: <span className="font-semibold">{balanceText}</span>
              </p>
            </div>

            <div>
              <label className="text-sm text-slate-700">Observação (opcional)</label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ex: Depósito via transferência..."
                rows={3}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 outline-none focus:border-slate-400"
              />
            </div>

            {/* Botões responsivos */}
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end">
              <button
                type="button"
                onClick={() => {
                  setUserId("");
                  setAsset("BRL");
                  setAmountRaw("");
                  setNote("");
                  setMsg(null);
                }}
                className="w-full sm:w-auto rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-700 hover:bg-slate-50"
              >
                Limpar
              </button>

              <button
                type="submit"
                className="w-full sm:w-auto rounded-xl bg-slate-900 px-4 py-2.5 text-white font-semibold hover:opacity-90"
              >
                Confirmar Depósito
              </button>
            </div>
          </form>
        </div>

        {/* Summary */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm lg:sticky lg:top-6 h-fit">
          <div className="border-b border-slate-100 p-4 sm:p-5">
            <h3 className="text-slate-900 font-semibold">Saldos (mock)</h3>
            <p className="text-slate-500 text-sm mt-1">
              Atualiza em tempo real após depósito.
            </p>
          </div>

          <div className="p-4 sm:p-5 space-y-3">
            {ASSETS.map((a) => {
              const v = balances[a];
              const text = a === "BRL" ? formatBRL(v) : `${formatAsset(a, v)} ${a}`;
              return (
                <div
                  key={a}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-3"
                >
                  <div className="text-slate-700 font-medium">{a}</div>
                  <div className="text-slate-900 font-bold text-right break-all">
                    {text}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}