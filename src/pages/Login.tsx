import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md rounded-2xl bg-slate-900/60 border border-slate-800 p-6 shadow-xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white">Nexus</h1>
          <p className="text-slate-300 text-sm mt-1">
            Acesse o painel com seu e-mail e senha.
          </p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="text-sm text-slate-200">E-mail</label>
            <input
              type="email"
              placeholder="voce@email.com"
              className="mt-1 w-full rounded-xl bg-slate-950 border border-slate-800 px-4 py-3 text-slate-100 outline-none focus:border-slate-500"
            />
          </div>

          <div>
            <label className="text-sm text-slate-200">Senha</label>
            <input
              type="password"
              placeholder="••••••••"
              className="mt-1 w-full rounded-xl bg-slate-950 border border-slate-800 px-4 py-3 text-slate-100 outline-none focus:border-slate-500"
            />
          </div>

          <button
            type="button"
            onClick={() => navigate("/home")}
            className="w-full rounded-xl bg-white text-slate-900 font-semibold py-3 hover:opacity-90 transition"
          >
            Entrar
          </button>

          <p className="text-xs text-slate-400 text-center">
            *Login sem autenticação real
          </p>
        </form>
      </div>
    </div>
  );
}