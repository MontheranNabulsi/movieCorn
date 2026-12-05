import { ReactNode } from "react";
import { Info } from "lucide-react";
import Navigation from "@/components/Navigation";

const AuthShell = ({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) => (
  <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 text-white">
    <Navigation showSearch={false} />
    <main className="flex min-h-screen items-center justify-center px-4 pt-36 pb-10">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-black/40 p-6 shadow-2xl backdrop-blur-lg sm:p-8">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="mt-1 text-sm text-gray-400">{subtitle}</p>
        <div className="mt-6">{children}</div>
        <p className="mt-6 flex items-start gap-2 rounded-lg bg-white/5 p-3 text-xs text-gray-400">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
          <span>Demo accounts are stored only in this browser. There is no server, and nothing you enter is sent anywhere.</span>
        </p>
      </div>
    </main>
  </div>
);

export default AuthShell;
