export function formatBRL(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function formatAsset(asset: string, value: number) {
  const digits = asset === "BRL" ? 2 : asset === "USDT" ? 2 : 6;
  return value.toLocaleString("en-US", { maximumFractionDigits: digits });
}

export function formatDateBR(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("pt-BR");
}