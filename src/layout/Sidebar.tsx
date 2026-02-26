import { NavLink } from "react-router-dom";

const itemBase =
  "flex items-center gap-3 rounded-xl px-3 py-2 text-slate-200 hover:bg-slate-800/60";
const itemActive = "bg-blue-600 text-white hover:bg-blue-600";

export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:w-64 md:flex-col md:gap-6 md:bg-slate-950 md:border-r md:border-slate-900 md:p-4">
      <div className="flex items-center gap-3 px-2">
        <div className="h-9 w-9 rounded-xl bg-blue-600/20 border border-blue-600/30 grid place-items-center text-blue-200 font-bold">
          N
        </div>
        <div>
          <p className="text-white font-semibold leading-5">NexusDash</p>
          <p className="text-slate-400 text-xs">Crypto dashboard</p>
        </div>
      </div>

      <nav className="flex flex-col gap-2">
        <NavLink to="/home" className={({ isActive }) => `${itemBase} ${isActive ? itemActive : ""}`}>
          <span>🏠</span> Home
        </NavLink>
        <NavLink to="/users" className={({ isActive }) => `${itemBase} ${isActive ? itemActive : ""}`}>
          <span>👤</span> Usuários
        </NavLink>
        <NavLink to="/deposit" className={({ isActive }) => `${itemBase} ${isActive ? itemActive : ""}`}>
          <span>💳</span> Depósito
        </NavLink>
        <NavLink to="/withdraw" className={({ isActive }) => `${itemBase} ${isActive ? itemActive : ""}`}>
          <span>🏦</span> Saque
        </NavLink>
        <NavLink to="/convert" className={({ isActive }) => `${itemBase} ${isActive ? itemActive : ""}`}>
          <span>🔁</span> Conversão
        </NavLink>
      </nav>

      <div className="mt-auto pt-4 border-t border-slate-900">
        <button className="w-full rounded-xl bg-slate-900/60 border border-slate-800 px-3 py-2 text-slate-200 hover:bg-slate-800/60">
          Sair
        </button>
      </div>
    </aside>
  );
}