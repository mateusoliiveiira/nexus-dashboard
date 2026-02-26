import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

type DashboardLayoutProps = {
  title: string;
  children: ReactNode;
};

export default function DashboardLayout({ title, children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="mx-auto max-w-7xl p-4 md:p-6">
        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-50/95 shadow-2xl">
          <div className="flex">
            <Sidebar />

            <main className="flex-1 p-4 md:p-6">
              <Topbar title={title} />
              <div className="mt-6">{children}</div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}