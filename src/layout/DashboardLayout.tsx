import type { ReactNode } from "react";
import { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

type DashboardLayoutProps = {
  title: string;
  children: ReactNode;
};

export default function DashboardLayout({ title, children }: DashboardLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);
  const openMobile = () => setMobileOpen(true);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="mx-auto max-w-7xl p-4 md:p-6">
        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-50/95 shadow-2xl">
          <div className="flex min-h-[80vh]">
            {/* Sidebar DESKTOP */}
            <div className="hidden md:block">
              <Sidebar />
            </div>

            {/* Drawer MOBILE */}
            {mobileOpen && (
              <div className="md:hidden fixed inset-0 z-50">
                {/* backdrop */}
                <button
                  className="absolute inset-0 bg-black/50"
                  onClick={closeMobile}
                  aria-label="Fechar menu"
                  type="button"
                />
                {/* painel */}
                <div className="absolute left-0 top-0 h-full w-80 max-w-[85vw]">
                  <Sidebar onNavigate={closeMobile} />
                </div>
              </div>
            )}

            {/* Conteúdo */}
            <main className="flex-1 p-4 md:p-6 min-w-0">
              <Topbar title={title} onOpenMenu={openMobile} />
              <div className="mt-6">{children}</div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}