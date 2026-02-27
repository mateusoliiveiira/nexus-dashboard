import { useMemo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

type FieldErrors = { email?: string; password?: string; general?: string };

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [touched, setTouched] = useState({ email: false, password: false });
  const [errors, setErrors] = useState<FieldErrors>({});

  const strength = useMemo(() => {
    let s = 0;
    const p = password;
    if (p.length >= 6) s += 1;
    if (p.length >= 10) s += 1;
    if (/[A-Z]/.test(p)) s += 1;
    if (/[0-9]/.test(p)) s += 1;
    if (/[^A-Za-z0-9]/.test(p)) s += 1;
    return Math.min(5, s);
  }, [password]);

  function validate(nextEmail = email, nextPass = password) {
    const next: FieldErrors = {};
    if (!nextEmail.trim()) next.email = "Email é obrigatório.";
    else if (!isValidEmail(nextEmail)) next.email = "Formato de email inválido.";

    if (!nextPass) next.password = "Senha é obrigatória.";
    else if (nextPass.length < 6) next.password = "A senha deve ter no mínimo 6 caracteres.";

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setTouched({ email: true, password: true });
    if (!validate()) return;

    setSubmitting(true);
    try {
      // login fake (sem API)
      localStorage.setItem("user", email.trim());
      localStorage.setItem("auth", "1");

      // micro-delay só pra mostrar o loader (opcional)
      await new Promise((r) => setTimeout(r, 450));

      navigate("/home");
    } finally {
      setSubmitting(false);
    }
  }

  const showEmailError = touched.email && !!errors.email;
  const showPassError = touched.password && !!errors.password;

  const strengthLabel =
    strength <= 1 ? "Fraca" : strength === 2 ? "Ok" : strength === 3 ? "Boa" : strength === 4 ? "Forte" : "Muito forte";

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
      {/* BACKGROUND: blobs + grid */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-blue-600/25 blur-3xl animate-[pulse_6s_ease-in-out_infinite]" />
        <div className="absolute -bottom-48 -right-48 h-[560px] w-[560px] rounded-full bg-fuchsia-500/20 blur-3xl animate-[pulse_7s_ease-in-out_infinite]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.10),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(217,70,239,0.10),transparent_55%)]" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(to_right,rgba(148,163,184,.25)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,.25)_1px,transparent_1px)] [background-size:64px_64px]" />
      </div>

      <div className="relative min-h-screen flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-5xl grid lg:grid-cols-2 gap-8 items-stretch">
          {/* LEFT: marketing */}
          <div className="hidden lg:flex flex-col justify-between rounded-3xl border border-slate-800 bg-slate-900/30 backdrop-blur-xl p-10 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)]">
            <div>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-2xl bg-blue-600/20 border border-blue-600/30 grid place-items-center">
                  <span className="text-blue-200 font-black text-xl">N</span>
                </div>
                <div>
                  <p className="text-xl font-semibold leading-5">NexusDash</p>
                  <p className="text-slate-400 text-sm">Crypto dashboard</p>
                </div>
              </div>

              <h2 className="mt-10 text-4xl font-bold leading-tight">
                Entre no painel <span className="text-blue-400">com estilo</span> e
                <br />
                controle total.
              </h2>
              <p className="mt-4 text-slate-300/90">
                UI consistente, responsiva e organizada. Conversão com API real (CoinGecko) e o resto em mock.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">
                  <p className="text-xs text-slate-400">Status</p>
                  <p className="mt-1 text-lg font-semibold">Online</p>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">
                  <p className="text-xs text-slate-400">Modo</p>
                  <p className="mt-1 text-lg font-semibold">Demo</p>
                </div>
                <div className="col-span-2 rounded-2xl border border-slate-800 bg-slate-950/30 p-4">
                  <p className="text-xs text-slate-400">Dica rápida</p>
                  <p className="mt-1 text-sm text-slate-200">
                    Use o botão <span className="font-semibold text-white">Sair</span> para voltar ao{" "}
                    <span className="font-semibold text-white">/login</span>.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} NexusDash • UI demo
            </p>
          </div>

          {/* RIGHT: form card */}
          <div className="relative">
            {/* glow ring */}
            <div className="pointer-events-none absolute -inset-1 rounded-[28px] bg-gradient-to-r from-blue-600/30 via-fuchsia-500/20 to-blue-600/30 blur-xl opacity-70" />

            <div className="relative rounded-[28px] border border-slate-800 bg-slate-900/40 backdrop-blur-xl p-6 sm:p-8 shadow-[0_24px_70px_-28px_rgba(0,0,0,0.9)]">
              {/* top mini header (mobile) */}
              <div className="lg:hidden flex items-center gap-3 mb-6">
                <div className="h-11 w-11 rounded-2xl bg-blue-600/20 border border-blue-600/30 grid place-items-center">
                  <span className="text-blue-200 font-black text-lg">N</span>
                </div>
                <div>
                  <p className="text-lg font-semibold leading-5">NexusDash</p>
                  <p className="text-slate-400 text-xs">Crypto dashboard</p>
                </div>
              </div>

              <div className="flex items-start justify-between gap-3">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                    Bem-vindo de volta
                  </h1>
                  <p className="text-slate-300/90 mt-1 text-sm">
                    Acesse com seu email e senha (mín. 6 caracteres).
                  </p>
                </div>

                <div className="hidden sm:flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-slate-300">Live UI</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-4">
                {/* Email */}
                <div>
                  <label className="text-sm text-slate-200">Email</label>
                  <div
                    className={[
                      "mt-1 flex items-center gap-2 rounded-2xl border bg-slate-950/30 px-4 py-3 transition",
                      showEmailError ? "border-red-500/70" : "border-slate-800",
                      "focus-within:border-blue-500/70 focus-within:ring-4 focus-within:ring-blue-600/15",
                    ].join(" ")}
                  >
                    <span className="text-slate-400">✉️</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        const v = e.target.value;
                        setEmail(v);
                        if (touched.email) validate(v, password);
                      }}
                      onBlur={() => {
                        setTouched((t) => ({ ...t, email: true }));
                        validate();
                      }}
                      placeholder="voce@exemplo.com"
                      className="w-full bg-transparent outline-none text-slate-100 placeholder:text-slate-500"
                      autoComplete="email"
                    />
                  </div>
                  {showEmailError && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                </div>

                {/* Password */}
                <div>
                  <label className="text-sm text-slate-200">Senha</label>
                  <div
                    className={[
                      "mt-1 flex items-center gap-2 rounded-2xl border bg-slate-950/30 px-4 py-3 transition",
                      showPassError ? "border-red-500/70" : "border-slate-800",
                      "focus-within:border-blue-500/70 focus-within:ring-4 focus-within:ring-blue-600/15",
                    ].join(" ")}
                  >
                    <span className="text-slate-400">🔒</span>
                    <input
                      type={showPass ? "text" : "password"}
                      value={password}
                      onChange={(e) => {
                        const v = e.target.value;
                        setPassword(v);
                        if (touched.password) validate(email, v);
                      }}
                      onBlur={() => {
                        setTouched((t) => ({ ...t, password: true }));
                        validate();
                      }}
                      placeholder="••••••"
                      className="w-full bg-transparent outline-none text-slate-100 placeholder:text-slate-500"
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((s) => !s)}
                      className="text-xs px-3 py-1 rounded-xl border border-slate-800 bg-slate-900/40 hover:bg-slate-800/40 transition"
                      aria-label={showPass ? "Ocultar senha" : "Mostrar senha"}
                    >
                      {showPass ? "Ocultar" : "Mostrar"}
                    </button>
                  </div>

                  {/* Strength bar */}
                  <div className="mt-2">
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-slate-400">Força</p>
                      <p className="text-xs text-slate-300">{password ? strengthLabel : "—"}</p>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-red-500 via-yellow-400 to-emerald-400 transition-all duration-300"
                        style={{
                          width: `${password ? (strength / 5) * 100 : 0}%`,
                        }}
                      />
                    </div>
                  </div>

                  {showPassError && <p className="mt-1 text-xs text-red-400">{errors.password}</p>}
                </div>

                {/* Actions */}
                <div className="mt-2 flex items-center justify-between gap-3">
                  <label className="flex items-center gap-2 text-xs text-slate-300 select-none">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-slate-700 bg-slate-950/40"
                      defaultChecked
                      onChange={() => {}}
                    />
                    Manter conectado (demo)
                  </label>

                  <NavLink
                    to="/login"
                    className="text-xs text-blue-300 hover:text-blue-200 transition"
                    onClick={(e) => e.preventDefault()}
                  >
                    Esqueci a senha
                  </NavLink>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className={[
                    "mt-3 group relative overflow-hidden rounded-2xl px-4 py-3 font-semibold transition",
                    "bg-blue-600 hover:bg-blue-700 disabled:opacity-70 disabled:cursor-not-allowed",
                    "shadow-[0_18px_40px_-20px_rgba(37,99,235,0.8)]",
                  ].join(" ")}
                >
                  {/* shine */}
                  <span className="pointer-events-none absolute -inset-y-10 -left-40 w-40 rotate-12 bg-white/15 blur-md group-hover:translate-x-[520px] transition-transform duration-700" />
                  <span className="relative flex items-center justify-center gap-2">
                    {submitting ? (
                      <>
                        <span className="inline-block h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                        Entrando...
                      </>
                    ) : (
                      <>Entrar</>
                    )}
                  </span>
                </button>

                <p className="mt-2 text-center text-xs text-slate-400">
                  Ao entrar você será redirecionado para <span className="text-slate-200 font-semibold">/home</span>.
                </p>
              </form>

              {/* tiny footer */}
              <div className="mt-6 flex items-center justify-between text-[11px] text-slate-500">
                <span>React + Vite + TS</span>
                <span className="hidden sm:inline">Tailwind • UI demo</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* subtle bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950 to-transparent" />
    </div>
  );
}