import { ReactNode } from "react";
import Navigation from "@/components/Navigation";

export const cardClass = "rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-lg";

const PageShell = ({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) => (
  <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 text-white">
    <Navigation showSearch={false} />
    <main className="mx-auto max-w-6xl space-y-6 px-4 pt-40 pb-12 md:pt-36">
      <header>
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="mt-1 text-gray-300">{subtitle}</p>
      </header>
      {children}
    </main>
  </div>
);

export default PageShell;
