import { createContext, useContext, useMemo, useState } from "react";
import type { Asset, Movement, MovementType } from "../types";
import { movements as initialMovements } from "../mocks/movements";

type Balances = Record<Asset, number>;

type Store = {
  movements: Movement[];
  balances: Balances;
  deposit: (args: {
    userId: string;
    asset: Asset;
    amount: number;
    note?: string;
  }) => { ok: boolean; message: string };
  withdraw: (args: {
    userId: string;
    asset: Asset;
    amount: number;
    note?: string;
  }) => { ok: boolean; message: string };
  convert: (args: {
    userId: string;
    fromAsset: Asset;
    toAsset: Asset;
    fromAmount: number;
    toAmount: number;
    rate: number;
  }) => { ok: boolean; message: string };
};

const AppStoreContext = createContext<Store | null>(null);

function calcBalances(list: Movement[]): Balances {
  const bal: Balances = { BRL: 0, BTC: 0, ETH: 0, USDT: 0 };
  for (const m of list) {
    const sign = m.type === "DEPOSIT" ? 1 : -1;
    bal[m.asset] += sign * m.amount;
  }
  return bal;
}
function uid() {
  // ids únicos de verdade (evita sobrescrever item no React)
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `m_${Date.now()}_${Math.random().toString(16).slice(2)}_${Math.random()
    .toString(16)
    .slice(2)}`;
}

function validateAmount(amount: number) {
  if (!Number.isFinite(amount)) return "Valor inválido.";
  if (amount <= 0) return "Informe um valor maior que zero.";
  return null;
}

function createMovement(params: {
  userId: string;
  type: MovementType;
  asset: Asset;
  amount: number;
  note?: string;
  createdAt?: string; // ✅ permite injetar a mesma data em conversões
}): Movement {
  return {
    id: uid(),
    userId: params.userId,
    type: params.type,
    asset: params.asset,
    amount: params.amount,
    note: params.note?.trim() ? params.note.trim() : undefined,
    createdAt: params.createdAt ?? new Date().toISOString(),
  };
}

export function AppStoreProvider({ children }: { children: React.ReactNode }) {
  const [movements, setMovements] = useState<Movement[]>(initialMovements);

  const balances = useMemo(() => calcBalances(movements), [movements]);

  // ================= DEPÓSITO =================
  const deposit: Store["deposit"] = ({ userId, asset, amount, note }) => {
    if (!userId) return { ok: false, message: "Selecione um usuário." };

    const err = validateAmount(amount);
    if (err) return { ok: false, message: err };

    const m = createMovement({ userId, type: "DEPOSIT", asset, amount, note });
    setMovements((prev) => [m, ...prev]);

    return { ok: true, message: "Depósito registrado com sucesso." };
  };

  // ================= SAQUE =================
  const withdraw: Store["withdraw"] = ({ userId, asset, amount, note }) => {
    if (!userId) return { ok: false, message: "Selecione um usuário." };

    const err = validateAmount(amount);
    if (err) return { ok: false, message: err };

    const current = balances[asset];
    if (amount > current)
      return { ok: false, message: "Saldo insuficiente para saque." };

    const m = createMovement({ userId, type: "WITHDRAW", asset, amount, note });
    setMovements((prev) => [m, ...prev]);

    return { ok: true, message: "Saque registrado com sucesso." };
  };

  // ================= CONVERSÃO =================
  const convert: Store["convert"] = ({
    userId,
    fromAsset,
    toAsset,
    fromAmount,
    toAmount,
    rate,
  }) => {
    if (!userId) return { ok: false, message: "Selecione um usuário." };

    if (fromAsset === toAsset) {
      return {
        ok: false,
        message: "Escolha ativos diferentes para conversão.",
      };
    }

    const err = validateAmount(fromAmount);
    if (err) return { ok: false, message: err };

    if (!Number.isFinite(toAmount) || toAmount <= 0) {
      return { ok: false, message: "Falha ao calcular valor convertido." };
    }

    const current = balances[fromAsset];
    if (fromAmount > current) {
      return { ok: false, message: "Saldo insuficiente no ativo de origem." };
    }

    // ✅ Note contém "Conversão" (seu dashboard detecta com "convers")
    const note = `Conversão ${fromAsset}→${toAsset} | taxa: ${rate}`;

    // ✅ garante as 2 movimentações com o MESMO timestamp
    const createdAt = new Date().toISOString();

    // saída do ativo origem
    const out = createMovement({
      userId,
      type: "WITHDRAW",
      asset: fromAsset,
      amount: fromAmount,
      note,
      createdAt,
    });

    // entrada do ativo destino
    const inn = createMovement({
      userId,
      type: "DEPOSIT",
      asset: toAsset,
      amount: toAmount,
      note,
      createdAt,
    });

    // joga no topo pra aparecer no dashboard imediatamente
    setMovements((prev) => [inn, out, ...prev]);

    return { ok: true, message: "Conversão realizada com sucesso." };
  };

  const value: Store = {
    movements,
    balances,
    deposit,
    withdraw,
    convert,
  };

  return (
    <AppStoreContext.Provider value={value}>
      {children}
    </AppStoreContext.Provider>
  );
}

export function useAppStore() {
  const ctx = useContext(AppStoreContext);
  if (!ctx) {
    throw new Error(
      "useAppStore deve ser usado dentro de <AppStoreProvider />"
    );
  }
  return ctx;
}