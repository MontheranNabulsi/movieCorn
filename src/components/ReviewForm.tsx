import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import { loadEntries, saveEntries } from "@/lib/activity";
import { reward } from "@/lib/wallet";
import { Movie } from "@/types/movie";

const ReviewForm = ({ movie }: { movie: Movie }) => {
  const { user } = useAuth();
  const existing = user ? loadEntries(user.id).find((e) => e.titleId === movie.id) : undefined;
  const [rating, setRating] = useState(existing?.rating ?? 0);
  const [comment, setComment] = useState(existing?.comment ?? "");
  const [recommend, setRecommend] = useState(existing?.recommend ?? false);
  const [status, setStatus] = useState("");

  if (!user)
    return <p className="mb-6 text-sm text-gray-400"><Link to="/signin" className="text-purple-400 underline">Sign in</Link> to rate this title and add it to your timeline.</p>;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!rating) return setStatus("Pick a star rating first.");
    const rest = loadEntries(user.id).filter((x) => x.titleId !== movie.id);
    saveEntries(user.id, [
      { titleId: movie.id, title: movie.title, poster: movie.poster_path, rating, comment: comment.trim().slice(0, 500), recommend, date: new Date().toISOString() },
      ...rest,
    ]);
    const gained = reward(user.id, movie.id, !!comment.trim());
    setStatus(gained ? `Saved to your timeline. +${gained} points` : "Saved to your timeline.");
  };

  return (
    <form onSubmit={submit} className="mb-6 space-y-3 rounded-xl border border-white/10 bg-white/5 p-4">
      <p className="font-semibold">Watched it?</p>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" aria-label={`${n} stars`} aria-pressed={rating === n} onClick={() => setRating(n)}>
            <Star className={`h-6 w-6 ${n <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-500"}`} />
          </button>
        ))}
      </div>
      <Textarea aria-label="Your comment" rows={3} maxLength={500} placeholder="What did you think?" value={comment} onChange={(e) => setComment(e.target.value)} className="bg-white/10 border-white/20 text-white" />
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={recommend} onChange={(e) => setRecommend(e.target.checked)} />I recommend it
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white">Save</Button>
        <span role="status" className="text-sm text-gray-300">{status}</span>
      </div>
    </form>
  );
};

export default ReviewForm;
