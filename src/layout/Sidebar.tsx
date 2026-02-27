import { NavLink, useNavigate } from "react-router-dom";

type SidebarProps = {
  onNavigate?: () => void; // fecha o drawer no mobile
};

const itemBase =
  "flex items-center gap-3 rounded-xl px-3 py-2 text-slate-200 hover:bg-slate-800/60 transition";
const itemActive = "bg-blue-600 text-white hover:bg-blue-600";

export default function Sidebar({ onNavigate }: SidebarProps) {
  const navigate = useNavigate();

  function handleLogout() {
    // opcional: limpar algo salvo
    // localStorage.removeItem("user");
    // localStorage.removeItem("token");

    // fecha o menu no mobile (se existir)
    onNavigate?.();

    // redireciona pro login
    navigate("/login");
  }

  return (
    <aside
      className="
        w-72 max-w-[320px] h-full
        bg-slate-950 border-r border-slate-900
        flex flex-col gap-6 p-4
        md:w-64
      "
    >
      {/* Header mobile (aparece no drawer) */}
      <div className="md:hidden flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-blue-600/20 border border-blue-600/30 grid place-items-center text-blue-200 font-bold">
            N
          </div>
          <div>
            <p className="text-white font-semibold leading-5">Dash</p>
            <p className="text-slate-400 text-xs">Crypto dashboard</p>
          </div>
        </div>

        <button
          onClick={onNavigate}
          className="h-10 w-10 rounded-xl border border-slate-800 bg-slate-900/60 grid place-items-center text-slate-200 hover:bg-slate-800/60"
          aria-label="Fechar menu"
          type="button"
        >
          ✕
        </button>
      </div>

      {/* Header desktop */}
      <div className="hidden md:flex items-center gap-3 px-2">
        <div className="h-9 w-9 rounded-xl bg-blue-600/20 border border-blue-600/30 grid place-items-center text-blue-200 font-bold">
          N
        </div>
        <div>
          <p className="text-white font-semibold leading-5">NexusDash</p>
          <p className="text-slate-400 text-xs">Crypto dashboard</p>
        </div>
      </div>

      <nav className="flex flex-col gap-2">
        <NavLink
          to="/home"
          onClick={onNavigate}
          className={({ isActive }) => `${itemBase} ${isActive ? itemActive : ""}`}
        >
          <span>🏠</span> Home
        </NavLink>

        <NavLink
          to="/users"
          onClick={onNavigate}
          className={({ isActive }) => `${itemBase} ${isActive ? itemActive : ""}`}
        >
          <span>👤</span> Usuários
        </NavLink>

        <NavLink
          to="/deposit"
          onClick={onNavigate}
          className={({ isActive }) => `${itemBase} ${isActive ? itemActive : ""}`}
        >
          <span>💳</span> Depósito
        </NavLink>

        <NavLink
          to="/withdraw"
          onClick={onNavigate}
          className={({ isActive }) => `${itemBase} ${isActive ? itemActive : ""}`}
        >
          <span>🏦</span> Saque
        </NavLink>

        <NavLink
          to="/convert"
          onClick={onNavigate}
          className={({ isActive }) => `${itemBase} ${isActive ? itemActive : ""}`}
        >
          <span>🔁</span> Conversão
        </NavLink>
      </nav>

      <div className="mt-auto pt-4 border-t border-slate-900">
        <button
          onClick={handleLogout}
          className="w-full rounded-xl bg-slate-900/60 border border-slate-800 px-3 py-2 text-slate-200 hover:bg-slate-800/60 transition"
          type="button"
        >
          Sair
        </button>
      </div>
    </aside>
  );
}