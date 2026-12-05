import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageShell, { cardClass } from "@/components/PageShell";
import { useMovies } from "@/hooks/useMovies";
import { openTrailer } from "@/utils/trailer";

const WEEK = 7 * 24 * 60 * 60 * 1000;
const FIRST_SATURDAY = new Date(2026, 0, 3).getTime(); // local midnight

const Room = () => {
  const { movies } = useMovies();
  const anime = (movies ?? []).filter((m) => m.anime);
  const week = Math.floor((Date.now() - FIRST_SATURDAY) / WEEK);
  const nextChange = new Date(FIRST_SATURDAY + (week + 1) * WEEK);
  const lineup = anime.length ? [0, 1, 2, 3].map((i) => anime[(week + i) % anime.length]) : [];
  const [now, ...upcoming] = lineup;

  return (
    <PageShell title="Room" subtitle="A featured anime that changes every weekend. Trailers play on YouTube.">
      {!now ? <div className={cardClass}>Loading this week's show…</div> : (
        <>
          <section className="relative overflow-hidden rounded-2xl border border-white/10">
            <img src={`https://image.tmdb.org/t/p/w1280${now.backdrop_path}`} alt="" className="h-80 w-full object-cover" />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black via-black/60 to-transparent p-6">
              <p className="text-sm font-semibold uppercase text-red-400">This week</p>
              <h2 className="text-3xl font-bold">{now.title}</h2>
              <p className="mt-1 max-w-2xl text-sm text-gray-200">{now.overview}</p>
              <Button className="mt-3 w-fit bg-purple-600 text-white hover:bg-purple-700" onClick={() => openTrailer(now)}><Play className="mr-2 h-4 w-4" />Watch trailer</Button>
            </div>
          </section>
          <p className="text-sm text-gray-300">Next change: {nextChange.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</p>
          <h2 className="text-xl font-semibold">Coming up</h2>
          <ul className="grid gap-4 sm:grid-cols-3">
            {upcoming.map((m, i) => (
              <li key={m.id} className={`${cardClass} !p-3`}>
                <img src={`https://image.tmdb.org/t/p/w500${m.backdrop_path}`} alt="" loading="lazy" className="rounded-lg" />
                <p className="mt-2 font-medium">{m.title}</p>
                <p className="text-xs text-gray-400">{new Date(FIRST_SATURDAY + (week + 1 + i) * WEEK).toLocaleDateString()}</p>
              </li>
            ))}
          </ul>
        </>
      )}
    </PageShell>
  );
};

export default Room;
