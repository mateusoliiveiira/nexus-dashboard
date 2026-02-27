import { useMemo, useState } from "react";
import DashboardLayout from "../layout/DashboardLayout";
import { users } from "../mocks/users";
import type { UserStatus } from "../types";
import { formatDateBR } from "../utils/format";

const STATUS_LABEL: Record<UserStatus, string> = {
  ACTIVE: "Ativo",
  PENDING: "Pendente",
  BLOCKED: "Bloqueado",
};

function initials(name: string) {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase()).join("") || "U";
}

function StatusPill({ status }: { status: UserStatus }) {
  const cls =
    status === "ACTIVE"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : status === "PENDING"
      ? "bg-amber-50 text-amber-700 border-amber-200"
      : "bg-rose-50 text-rose-700 border-rose-200";

  const dot =
    status === "ACTIVE"
      ? "bg-emerald-500"
      : status === "PENDING"
      ? "bg-amber-500"
      : "bg-rose-500";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-semibold ${cls}`}
    >
      <span className={`h-2 w-2 rounded-full ${dot}`} />
      {STATUS_LABEL[status]}
    </span>
  );
}

function StatCard({
  title,
  value,
  hint,
  tone,
  icon,
}: {
  title: string;
  value: string;
  hint?: string;
  tone: "good" | "warn" | "bad" | "neutral";
  icon: string;
}) {
  const ring =
    tone === "good"
      ? "ring-emerald-500/10"
      : tone === "warn"
      ? "ring-amber-500/10"
      : tone === "bad"
      ? "ring-rose-500/10"
      : "ring-slate-500/10";

  const iconCls =
    tone === "good"
      ? "bg-emerald-50 border-emerald-100 text-emerald-700"
      : tone === "warn"
      ? "bg-amber-50 border-amber-100 text-amber-700"
      : tone === "bad"
      ? "bg-rose-50 border-rose-100 text-rose-700"
      : "bg-slate-50 border-slate-200 text-slate-700";

  return (
    <div className={`rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm ring-1 ${ring}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-slate-500">{title}</p>
          <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900 leading-none tabular-nums">
            {value}
          </p>
          {hint ? <p className="mt-2 text-xs text-slate-500">{hint}</p> : null}
        </div>
        <div className={`h-9 w-9 rounded-xl border grid place-items-center shrink-0 ${iconCls}`}>
          <span className="text-base">{icon}</span>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <div className="text-[11px] uppercase tracking-wide text-slate-400">
        {label}
      </div>
      <div className="text-sm text-slate-700 break-words">{value}</div>
    </div>
  );
}

export default function Users() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"ALL" | UserStatus>("ALL");
  const [page, setPage] = useState(1);

  const pageSize = 8;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return users
      .filter((u) => (status === "ALL" ? true : u.status === status))
      .filter((u) => {
        if (!q) return true;
        return (
          u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => +new Date(b.lastActiveAt) - +new Date(a.lastActiveAt));
  }, [query, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);

  const pageItems = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage]);

  function goTo(p: number) {
    setPage(Math.min(Math.max(1, p), totalPages));
  }

  // stats “senior”
  const stats = useMemo(() => {
    const total = filtered.length;
    const active = filtered.filter((u) => u.status === "ACTIVE").length;
    const pending = filtered.filter((u) => u.status === "PENDING").length;
    const blocked = filtered.filter((u) => u.status === "BLOCKED").length;
    return { total, active, pending, blocked };
  }, [filtered]);

  return (
    <DashboardLayout title="Usuários">
      {/* TOP STRIP */}
      <section className="rounded-3xl border border-slate-200 bg-white shadow-sm p-4 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl font-semibold text-slate-900">
              Gestão de usuários
            </h2>
            <p className="text-sm text-slate-500">
              Busque, filtre por status e acompanhe a atividade recente.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
              Resultados:{" "}
              <span className="font-semibold text-slate-900">{filtered.length}</span>
            </span>
            <button
              type="button"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
              onClick={() => {
                setQuery("");
                setStatus("ALL");
                setPage(1);
              }}
            >
              Limpar filtros
            </button>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total" value={`${stats.total}`} hint="Com filtros aplicados" tone="neutral" icon="👤" />
        <StatCard title="Ativos" value={`${stats.active}`} hint="Liberados" tone="good" icon="✅" />
        <StatCard title="Pendentes" value={`${stats.pending}`} hint="Aguardando" tone="warn" icon="⏳" />
        <StatCard title="Bloqueados" value={`${stats.blocked}`} hint="Sem acesso" tone="bad" icon="⛔" />
      </section>

      <div className="mt-6 rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        {/* Header + filtros */}
        <div className="border-b border-slate-100 p-4 sm:p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-slate-900 font-semibold text-lg">Lista</h3>
              <p className="text-slate-500 text-sm">
                Página {safePage} de {totalPages}
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-center">
              <div className="relative w-full md:w-80">
                <input
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Buscar por nome ou e-mail..."
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 pr-10 text-slate-900 outline-none focus:border-slate-400"
                />
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                  ⌕
                </span>
              </div>

              <select
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value as any);
                  setPage(1);
                }}
                className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-slate-400 md:w-44"
              >
                <option value="ALL">Todos</option>
                <option value="ACTIVE">Ativo</option>
                <option value="PENDING">Pendente</option>
                <option value="BLOCKED">Bloqueado</option>
              </select>
            </div>
          </div>
        </div>

        {/* MOBILE: Cards */}
        <div className="md:hidden p-4 sm:p-5">
          <div className="flex flex-col gap-3">
            {pageItems.map((u) => (
              <div
                key={u.id}
                className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm hover:bg-slate-50/60 transition"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-11 w-11 rounded-2xl bg-slate-900 text-white grid place-items-center font-bold shrink-0">
                      {initials(u.name)}
                    </div>
                    <div className="min-w-0">
                      <div className="text-slate-900 font-semibold truncate">
                        {u.name}
                      </div>
                      <div className="text-slate-500 text-xs truncate">
                        {u.email}
                      </div>
                    </div>
                  </div>
                  <StatusPill status={u.status} />
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3">
                  <Field label="ID" value={u.id} />
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Criado em" value={formatDateBR(u.createdAt)} />
                    <Field label="Última atividade" value={formatDateBR(u.lastActiveAt)} />
                  </div>
                </div>
              </div>
            ))}

            {pageItems.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 p-8 text-center text-slate-500">
                Nenhum usuário encontrado.
              </div>
            ) : null}
          </div>
        </div>

        {/* DESKTOP: Tabela “premium” */}
        <div className="hidden md:block">
          <div className="overflow-x-auto">
            <table className="min-w-[980px] w-full text-sm">
              <thead className="text-slate-500">
                <tr className="border-b border-slate-100">
                  <th className="px-6 py-3 text-left font-medium">Usuário</th>
                  <th className="px-6 py-3 text-left font-medium">Status</th>
                  <th className="px-6 py-3 text-left font-medium">Criado em</th>
                  <th className="px-6 py-3 text-left font-medium">Última atividade</th>
                  <th className="px-6 py-3 text-right font-medium">Ações</th>
                </tr>
              </thead>

              <tbody>
                {pageItems.map((u) => (
                  <tr
                    key={u.id}
                    className="border-b border-slate-50 last:border-b-0 hover:bg-slate-50/70 transition"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-10 w-10 rounded-2xl bg-slate-900 text-white grid place-items-center font-bold shrink-0">
                          {initials(u.name)}
                        </div>
                        <div className="min-w-0">
                          <div className="text-slate-900 font-semibold truncate">
                            {u.name}
                          </div>
                          <div className="text-slate-500 text-xs truncate">
                            {u.email} • <span className="text-slate-400">ID: {u.id}</span>
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <StatusPill status={u.status} />
                    </td>

                    <td className="px-6 py-4 text-slate-700 whitespace-nowrap tabular-nums">
                      {formatDateBR(u.createdAt)}
                    </td>

                    <td className="px-6 py-4 text-slate-700 whitespace-nowrap tabular-nums">
                      {formatDateBR(u.lastActiveAt)}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                          onClick={() => alert(`Ver perfil: ${u.name}`)}
                        >
                          Ver
                        </button>
                        <button
                          type="button"
                          className="rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition"
                          onClick={() => alert(`Ação rápida (mock) em: ${u.name}`)}
                        >
                          Ação
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {pageItems.length === 0 ? (
                  <tr>
                    <td className="px-6 py-10 text-center text-slate-500" colSpan={5}>
                      Nenhum usuário encontrado.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>

        {/* Paginação */}
        <div className="border-t border-slate-100 p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-slate-500">
              Página <span className="font-semibold text-slate-700">{safePage}</span> de{" "}
              <span className="font-semibold text-slate-700">{totalPages}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => goTo(1)}
                disabled={safePage === 1}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                «
              </button>
              <button
                onClick={() => goTo(safePage - 1)}
                disabled={safePage === 1}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                Anterior
              </button>

              <button
                onClick={() => goTo(safePage + 1)}
                disabled={safePage === totalPages}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                Próxima
              </button>
              <button
                onClick={() => goTo(totalPages)}
                disabled={safePage === totalPages}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                »
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}