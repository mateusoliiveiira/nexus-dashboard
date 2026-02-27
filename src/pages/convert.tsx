import { useEffect, useMemo, useRef, useState } from "react";
import DashboardLayout from "../layout/DashboardLayout";
import { users } from "../mocks/users";
import type { Asset } from "../types";
import { useAppStore } from "../store/appstoree";
import { formatAsset, formatBRL } from "../utils/format";

const ASSETS: Asset[] = ["BRL", "BTC", "ETH", "USDT"];

// CoinGecko IDs
const CG_ID: Record<Exclude<Asset, "BRL">, string> = {
  BTC: "bitcoin",
  ETH: "ethereum",
  USDT: "tether",
};

type PriceBRL = Record<string, { brl: number }>;

function parseAmount(input: string) {
  const normalized = input.replace(/\s/g, "").replace(",", ".");
  return Number(normalized);
}

export default function Convert() {
  const { balances, convert } = useAppStore();

  const [userId, setUserId] = useState("");
  const [fromAsset, setFromAsset] = useState<Asset>("BRL");
  const [toAsset, setToAsset] = useState<Asset>("USDT");
  const [fromAmountRaw, setFromAmountRaw] = useState("");

  const [rate, setRate] = useState<number | null>(null);
  const [toAmount, setToAmount] = useState<number | null>(null);

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // cache simples pra evitar chamadas desnecessárias
  const cacheRef = useRef(new Map<string, { rate: number; ts: number }>());
  const lastReqKeyRef = useRef<string>("");

  const fromAmount = useMemo(() => parseAmount(fromAmountRaw), [fromAmountRaw]);

  const fromBalanceText = useMemo(() => {
    const v = balances[fromAsset];
    return fromAsset === "BRL"
      ? formatBRL(v)
      : `${formatAsset(fromAsset, v)} ${fromAsset}`;
  }, [balances, fromAsset]);

  const previewText = useMemo(() => {
    if (!rate || !toAmount || !Number.isFinite(toAmount)) return "-";
    if (toAsset === "BRL") return formatBRL(toAmount);
    return `${formatAsset(toAsset, toAmount)} ${toAsset}`;
  }, [rate, toAmount, toAsset]);

  function swap() {
    setFromAsset(toAsset);
    setToAsset(fromAsset);
    setMsg(null);
    setErr(null);
  }

  // calcula taxa via CoinGecko (sempre usando preço em BRL)
  async function fetchRate(pairKey: string, fromA: Asset, toA: Asset, signal: AbortSignal) {
    // cache 60s
    const cached = cacheRef.current.get(pairKey);
    const now = Date.now();
    if (cached && now - cached.ts < 60_000) return cached.rate;

    const ids = new Set<string>();
    if (fromA !== "BRL") ids.add(CG_ID[fromA as Exclude<Asset, "BRL">]);
    if (toA !== "BRL") ids.add(CG_ID[toA as Exclude<Asset, "BRL">]);

    if (ids.size === 0) return 1;

    const url =
      `https://api.coingecko.com/api/v3/simple/price?ids=${encodeURIComponent(
        [...ids].join(",")
      )}&vs_currencies=brl`;

    const res = await fetch(url, { signal });
    if (!res.ok) throw new Error("Falha ao buscar cotação na CoinGecko.");

    const data = (await res.json()) as PriceBRL;

    const priceBRL = (asset: Asset) => {
      if (asset === "BRL") return 1;
      const id = CG_ID[asset as Exclude<Asset, "BRL">];
      const p = data?.[id]?.brl;
      if (!p || !Number.isFinite(p)) throw new Error("Cotação inválida recebida.");
      return p;
    };

    const fromBRL = priceBRL(fromA);
    const toBRL = priceBRL(toA);
    const computed = fromBRL / toBRL;

    cacheRef.current.set(pairKey, { rate: computed, ts: now });
    return computed;
  }

  // debounce + abort para evitar múltiplas chamadas
  useEffect(() => {
    setMsg(null);
    setErr(null);
    setRate(null);
    setToAmount(null);

    if (fromAsset === toAsset) {
      setErr("Escolha ativos diferentes.");
      return;
    }

    if (!fromAmountRaw.trim()) return;

    const amt = fromAmount;
    if (!Number.isFinite(amt) || amt <= 0) {
      setErr("Informe um valor válido.");
      return;
    }

    const pairKey = `${fromAsset}->${toAsset}`;
    lastReqKeyRef.current = pairKey;

    const controller = new AbortController();

    const t = setTimeout(async () => {
      try {
        setLoading(true);
        const r = await fetchRate(pairKey, fromAsset, toAsset, controller.signal);
        if (lastReqKeyRef.current !== pairKey) return;

        setRate(r);
        setToAmount(amt * r);
      } catch (e: any) {
        if (e?.name === "AbortError") return;
        setErr(e?.message || "Erro ao calcular conversão.");
      } finally {
        setLoading(false);
      }
    }, 450);

    return () => {
      clearTimeout(t);
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fromAsset, toAsset, fromAmountRaw]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);

    if (fromAsset === toAsset) {
      setMsg({ type: "err", text: "Escolha ativos diferentes." });
      return;
    }

    if (!rate || !toAmount) {
      setMsg({ type: "err", text: "Aguardando cálculo da taxa. Tente novamente." });
      return;
    }

    const res = convert({
      userId,
      fromAsset,
      toAsset,
      fromAmount,
      toAmount,
      rate,
    });

    if (res.ok) {
      // ✅ mensagem clara de concluído
      setMsg({ type: "ok", text: "✅ Conversão concluída com sucesso!" });

      // limpar
      setFromAmountRaw("");
      setRate(null);
      setToAmount(null);
      setErr(null);
    } else {
      setMsg({ type: "err", text: res.message });
    }
  }

  const rateText = useMemo(() => {
    if (!rate) return "-";
    const x =
      toAsset === "BRL"
        ? rate.toLocaleString("pt-BR", { maximumFractionDigits: 6 })
        : formatAsset(toAsset, rate);
    return `1 ${fromAsset} = ${x} ${toAsset}`;
  }, [rate, fromAsset, toAsset]);

  return (
    <DashboardLayout title="Conversão">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Form */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-5">
            <h2 className="text-slate-900 font-semibold text-lg">Converter Ativos</h2>
            <p className="text-slate-500 text-sm mt-1">
              Cotação em tempo real via CoinGecko 
            </p>
          </div>

          <form className="p-5 space-y-4" onSubmit={onSubmit}>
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

            {err ? (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                {err}
              </div>
            ) : null}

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

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm text-slate-700">De</label>
                <select
                  value={fromAsset}
                  onChange={(e) => setFromAsset(e.target.value as Asset)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-slate-400"
                >
                  {ASSETS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-slate-500 mt-1">
                  Saldo atual: <span className="font-semibold">{fromBalanceText}</span>
                </p>
              </div>

              <div>
                <label className="text-sm text-slate-700">Para</label>
                <select
                  value={toAsset}
                  onChange={(e) => setToAsset(e.target.value as Asset)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-slate-400"
                >
                  {ASSETS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={swap}
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-700 hover:bg-slate-50"
                >
                  Inverter ↕
                </button>
              </div>
            </div>

            <div>
              <label className="text-sm text-slate-700">Valor ({fromAsset})</label>
              <input
                value={fromAmountRaw}
                onChange={(e) => setFromAmountRaw(e.target.value)}
                placeholder={fromAsset === "BRL" ? "Ex: 1000,00" : "Ex: 0.05"}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 outline-none focus:border-slate-400"
              />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm text-slate-600">Taxa</div>
                <div className="text-sm font-semibold text-slate-900">
                  {loading ? "Carregando..." : rateText}
                </div>
              </div>

              <div className="mt-2 flex items-center justify-between gap-3">
                <div className="text-sm text-slate-600">Você recebe (estimado)</div>
                <div className="text-lg font-bold text-slate-900">
                  {loading ? "..." : previewText}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setUserId("");
                  setFromAsset("BRL");
                  setToAsset("USDT");
                  setFromAmountRaw("");
                  setRate(null);
                  setToAmount(null);
                  setErr(null);
                  setMsg(null);
                }}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-700 hover:bg-slate-50"
              >
                Limpar
              </button>

              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-slate-900 px-4 py-2.5 text-white font-semibold hover:opacity-90 disabled:opacity-60"
              >
                Confirmar Conversão
              </button>
            </div>
          </form>
        </div>

        {/* Summary */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-5">
            <h3 className="text-slate-900 font-semibold">Saldos (tempo real)</h3>
            <p className="text-slate-500 text-sm mt-1">Atualiza após confirmar conversão.</p>
          </div>

          <div className="p-5 space-y-4">
            {ASSETS.map((a) => {
              const v = balances[a];
              const text = a === "BRL" ? formatBRL(v) : `${formatAsset(a, v)} ${a}`;
              return (
                <div key={a} className="flex items-center justify-between">
                  <div className="text-slate-700 font-medium">{a}</div>
                  <div className="text-slate-900 font-bold">{text}</div>
                </div>
              );
            })}
          </div>

          <div className="px-5 pb-5 text-xs text-slate-500">
            Fonte de preço: CoinGecko (simple/price).
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}