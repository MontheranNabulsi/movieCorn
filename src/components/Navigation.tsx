
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Search, Menu, X, Film, Settings, LogIn, Circle, Clock } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useWallet } from "@/lib/wallet";
import { AVATARS } from "@/data/market";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const TABS = [
  { to: "/", label: "Browse", Icon: Circle },
  { to: "/tv", label: "TV Shows", Icon: Clock },
  { to: "/movies", label: "Movies" },
  { to: "/room", label: "Room" },
  { to: "/music", label: "Music" },
  { to: "/social", label: "Social" },
  { to: "/timeline", label: "Timeline" },
  { to: "/market", label: "Market" },
  { to: "/support", label: "Support" },
];

interface NavigationProps {
  onSearch?: (term: string) => void;
  searchTerm?: string;
  showSearch?: boolean;
  watchlistCount?: number;
}

const Navigation = ({ onSearch, searchTerm = "", showSearch = true, watchlistCount = 0 }: NavigationProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user } = useAuth();
  const wallet = useWallet(user?.id);
  const avatar = AVATARS.find((a) => a.id === wallet.equipped);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Film className="w-8 h-8 text-purple-400" />
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              MoviesCorn
            </span>
          </Link>

          {/* Search Bar */}
          {showSearch ? (
          <div className="hidden md:flex relative max-w-md flex-1 mx-8">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Search movies, actors, directors..."
              value={searchTerm}
              onChange={(e) => onSearch?.(e.target.value)}
              className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-purple-400"
            />
          </div>
          ) : (
            <div className="hidden md:block flex-1" />
          )}

          {/* Account */}
          <div className="hidden md:flex items-center gap-2">
            {user ? (
              <>
                <Link to="/market" className="text-sm font-semibold text-yellow-300">{wallet.points} pts</Link>
                <Button asChild variant="ghost" size="icon" className="text-white hover:text-purple-400" aria-label="Settings">
                  <Link to="/settings"><Settings className="w-5 h-5" /></Link>
                </Button>
                <Link to="/profile" aria-label="Your profile" className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-sm font-bold text-white">
                  {avatar?.emoji ?? user.displayName.charAt(0).toUpperCase()}
                </Link>
              </>
            ) : (
              <>
                <Button asChild variant="ghost" className="text-white hover:text-purple-400"><Link to="/signin">Sign in</Link></Button>
                <Button asChild className="bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-700 hover:to-purple-700 text-white"><Link to="/signup">Sign up</Link></Button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Search */}
        {showSearch && (
        <div className="md:hidden pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Search movies..."
              value={searchTerm}
              onChange={(e) => onSearch?.(e.target.value)}
              className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-purple-400"
            />
          </div>
        </div>
        )}

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-black/50 rounded-lg mb-4" onClick={() => setIsMobileMenuOpen(false)}>
              <Link to="/?section=watchlist" className="text-white hover:text-purple-400 block px-3 py-2 rounded-md">Watchlist ({watchlistCount})</Link>
              {user ? (
                <>
                  <Link to="/profile" className="text-white hover:text-purple-400 block px-3 py-2 rounded-md">Profile</Link>
                  <Link to="/settings" className="text-white hover:text-purple-400 block px-3 py-2 rounded-md">Settings</Link>
                </>
              ) : (
                <>
                  <Link to="/signin" className="text-white hover:text-purple-400 flex items-center gap-2 px-3 py-2 rounded-md"><LogIn className="w-4 h-4" />Sign in</Link>
                  <Link to="/signup" className="text-white hover:text-purple-400 block px-3 py-2 rounded-md">Sign up</Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Section tabs */}
      <div className="border-t border-white/5 bg-[#272e3a]">
        <div className="mx-auto flex h-12 max-w-7xl items-stretch overflow-x-auto px-2 sm:px-6">
          {TABS.map(({ to, label, Icon }) => (
            <NavLink key={to} to={to} end={to === "/"}
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-2 whitespace-nowrap border-b-[3px] px-3 text-sm font-medium uppercase lg:px-4 ${
                  isActive ? "border-white text-white" : "border-transparent text-gray-300 hover:text-white"
                }`}>
              {label}
              {Icon && <Icon className="h-3.5 w-3.5 fill-gray-400 text-[#272e3a]" />}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
