export default function Topbar({ title }: { title: string }) {
  return (
    <header className="flex items-center justify-between gap-4 rounded-2xl bg-white/70 backdrop-blur border border-slate-200 px-4 py-3">
      <h1 className="text-slate-900 font-semibold">{title}</h1>

      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-full bg-slate-200" />
        <button className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-700 hover:bg-slate-50">
          ☰
        </button>
      </div>
    </header>
  );
}