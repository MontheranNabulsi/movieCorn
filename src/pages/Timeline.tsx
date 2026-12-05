import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { Star, ThumbsUp, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageShell, { cardClass } from "@/components/PageShell";
import { useAuth } from "@/hooks/useAuth";
import { loadEntries, saveEntries } from "@/lib/activity";

const Timeline = () => {
  const { user } = useAuth();
  const [entries, setEntries] = useState(() => (user ? loadEntries(user.id) : []));
  const [onlyRec, setOnlyRec] = useState(false);
  if (!user) return <Navigate to="/signin" replace state={{ from: "/timeline" }} />;

  const remove = (id: number) => {
    const next = entries.filter((e) => e.titleId !== id);
    setEntries(next);
    saveEntries(user.id, next);
  };
  const shown = onlyRec ? entries.filter((e) => e.recommend) : entries;

  return (
    <PageShell title="Timeline" subtitle="Everything you watched, rated and recommended.">
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={onlyRec} onChange={(e) => setOnlyRec(e.target.checked)} />Show recommendations only
      </label>
      {shown.length === 0 && (
        <div className={cardClass}>Nothing here yet. Open a title from <Link to="/" className="text-purple-300 underline">Browse</Link> and rate it.</div>
      )}
      {shown.map((e) => (
        <article key={e.titleId} className={`${cardClass} flex gap-4`}>
          {e.poster && <img src={`https://image.tmdb.org/t/p/w185${e.poster}`} alt="" loading="lazy" className="h-28 w-20 shrink-0 rounded-md object-cover" />}
          <div className="min-w-0 flex-1">
            <h2 className="font-semibold">{e.title}</h2>
            <p className="text-xs text-gray-400">{new Date(e.date).toLocaleDateString()}</p>
            <p className="mt-1 flex" aria-label={`${e.rating} of 5 stars`}>
              {[1, 2, 3, 4, 5].map((n) => <Star key={n} className={`h-4 w-4 ${n <= e.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-600"}`} />)}
            </p>
            {e.comment && <p className="mt-2 whitespace-pre-wrap break-words text-gray-200">{e.comment}</p>}
            {e.recommend && <p className="mt-2 flex items-center gap-2 text-sm text-green-400"><ThumbsUp className="h-4 w-4" />Recommended</p>}
          </div>
          <Button variant="ghost" size="icon" aria-label={`Delete entry for ${e.title}`} onClick={() => remove(e.titleId)}><Trash2 className="h-4 w-4" /></Button>
        </article>
      ))}
    </PageShell>
  );
};

export default Timeline;
