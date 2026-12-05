import { ReactNode } from "react";
import { Link, NavLink, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Bookmark, LogOut, Settings, User } from "lucide-react";
import Navigation from "@/components/Navigation";
import { useAuth } from "@/hooks/useAuth";
import { useWatchlist } from "@/hooks/useWatchlist";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
    isActive ? "bg-purple-600/20 text-white border-l-2 border-purple-400" : "text-gray-300 hover:bg-white/5 hover:text-white border-l-2 border-transparent"
  }`;

const AccountLayout = ({ children }: { children: ReactNode }) => {
  const { user, signOut } = useAuth();
  const { watchlistCount } = useWatchlist();
  const location = useLocation();
  const navigate = useNavigate();

  if (!user) return <Navigate to="/signin" replace state={{ from: location.pathname }} />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 text-white">
      <Navigation showSearch={false} watchlistCount={watchlistCount} />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 pt-40 md:pt-36 pb-12 md:grid-cols-[260px_1fr]">
        <aside className="h-fit overflow-hidden rounded-2xl border border-white/10 bg-black/40 backdrop-blur-lg">
          <div className="flex items-center gap-3 border-b border-white/10 p-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-lg font-bold">
              {user.displayName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate font-semibold">{user.displayName}</p>
              <p className="truncate text-xs text-gray-400">@{user.username}</p>
            </div>
          </div>
          <nav aria-label="Account">
            <NavLink to="/profile" className={linkClass}><User className="h-4 w-4" />Profile</NavLink>
            <NavLink to="/settings" className={linkClass}><Settings className="h-4 w-4" />Settings</NavLink>
            <Link to="/?section=watchlist" className="flex items-center gap-3 border-l-2 border-transparent px-4 py-3 text-sm text-gray-300 transition-colors hover:bg-white/5 hover:text-white">
              <Bookmark className="h-4 w-4" />Watchlist
              {watchlistCount > 0 && <span className="ml-auto rounded-full bg-purple-500 px-2 py-0.5 text-xs">{watchlistCount}</span>}
            </Link>
            <button
              type="button"
              onClick={() => { signOut(); navigate("/"); }}
              className="flex w-full items-center gap-3 border-l-2 border-transparent px-4 py-3 text-left text-sm text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
            >
              <LogOut className="h-4 w-4" />Sign out
            </button>
          </nav>
        </aside>
        <main className="min-w-0 space-y-6">{children}</main>
      </div>
    </div>
  );
};

export default AccountLayout;
