import { Link } from "react-router-dom";
import { Bookmark, Calendar, Github, Globe, Instagram, Settings, Twitter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import AccountLayout from "@/components/AccountLayout";
import { useAuth } from "@/hooks/useAuth";
import { useWatchlist } from "@/hooks/useWatchlist";

const Profile = () => {
  const { user } = useAuth();
  const { watchlist, removeFromWatchlist, watchlistCount } = useWatchlist();
  if (!user) return <AccountLayout><></></AccountLayout>;

  const joined = new Date(user.createdAt).toLocaleDateString(undefined, { year: "numeric", month: "long" });
  const links = [
    { href: user.links.website, label: "Website", Icon: Globe },
    { href: user.links.github, label: "GitHub", Icon: Github },
    { href: user.links.twitter, label: "X / Twitter", Icon: Twitter },
    { href: user.links.instagram, label: "Instagram", Icon: Instagram },
  ].filter((l) => l.href);

  return (
    <AccountLayout>
      <section className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-lg">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold">{user.displayName}</h1>
            <p className="text-sm text-gray-400">@{user.username}</p>
          </div>
          <Button asChild variant="outline" className="bg-transparent border-white/30 text-white hover:bg-white/10">
            <Link to="/settings"><Settings className="mr-2 h-4 w-4" />Edit profile</Link>
          </Button>
        </div>
        <p className="mt-4 whitespace-pre-wrap text-gray-300">
          {user.bio || <span className="text-gray-500">No bio yet. Add one in Settings.</span>}
        </p>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-400">
          <span className="flex items-center gap-2"><Calendar className="h-4 w-4 text-purple-400" />Joined {joined}</span>
          <span className="flex items-center gap-2"><Bookmark className="h-4 w-4 text-purple-400" />{watchlistCount} in watchlist</span>
        </div>
        {links.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {links.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer nofollow"
                className="flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-sm text-gray-200 transition-colors hover:border-purple-400 hover:text-white">
                <Icon className="h-4 w-4" />{label}
              </a>
            ))}
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-lg">
        <h2 className="mb-4 text-lg font-semibold">My watchlist</h2>
        {watchlist.length === 0 ? (
          <p className="text-gray-400">
            Nothing saved yet. <Link to="/" className="text-purple-400 hover:underline">Browse movies</Link> and tap the heart to add some.
          </p>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {watchlist.map((m) => (
              <li key={m.id} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-2">
                {m.poster_path ? (
                  <img src={`https://image.tmdb.org/t/p/w185${m.poster_path}`} alt="" loading="lazy" className="h-20 w-14 rounded-md object-cover" />
                ) : <div className="h-20 w-14 rounded-md bg-white/10" />}
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{m.title}</p>
                  <p className="text-xs text-gray-400">{m.release_date?.slice(0, 4)}{m.genres?.length ? ` · ${m.genres.slice(0, 2).join(", ")}` : ""}</p>
                </div>
                <Button variant="ghost" size="icon" aria-label={`Remove ${m.title} from watchlist`} onClick={() => removeFromWatchlist(m.id)} className="text-gray-400 hover:text-white">
                  <X className="h-4 w-4" />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </AccountLayout>
  );
};

export default Profile;
