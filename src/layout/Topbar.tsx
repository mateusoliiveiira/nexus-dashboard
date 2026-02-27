type TopbarProps = {
  title: string;
  onOpenMenu?: () => void;

  // NOVO:
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
};

export default function Topbar({
  title,
  onOpenMenu,
  searchValue,
  onSearchChange,
  searchPlaceholder = "Buscar…",
}: TopbarProps) {
  const showSearch = typeof onSearchChange === "function";

  return (
    <header className="flex flex-col gap-3 sm:gap-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onOpenMenu}
            className="md:hidden h-10 w-10 rounded-xl bg-black text-white grid place-items-center hover:bg-slate-800 transition"
            aria-label="Abrir menu"
            type="button"
          >
            ☰
          </button>

          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-semibold text-slate-900 truncate">
              {title}
            </h1>
            <p className="text-slate-500 text-xs sm:text-sm truncate">
              Visão geral do seu painel
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="h-10 w-10 rounded-xl bg-black text-white grid place-items-center font-semibold">
            M
          </div>
        </div>
      </div>

      {/* Busca (só aparece quando a página passar onSearchChange) */}
      {showSearch ? (
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              🔎
            </span>
            <input
              value={searchValue ?? ""}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full h-11 rounded-2xl border border-slate-300 bg-white pl-10 pr-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-black/20"
              placeholder={searchPlaceholder}
            />
          </div>
        </div>
      ) : null}
    </header>
  );
}