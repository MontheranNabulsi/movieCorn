import { Music2 } from "lucide-react";
import PageShell, { cardClass } from "@/components/PageShell";

const TRACKS = [
  ["Inception", "Hans Zimmer"],
  ["Interstellar", "Hans Zimmer"],
  ["The Dark Knight", "Hans Zimmer & James Newton Howard"],
  ["The Godfather", "Nino Rota"],
  ["Titanic", "James Horner"],
  ["Avatar", "James Horner"],
  ["The Lord of the Rings: The Return of the King", "Howard Shore"],
  ["Forrest Gump", "Alan Silvestri"],
  ["The Shawshank Redemption", "Thomas Newman"],
  ["The Matrix", "Don Davis"],
  ["Avatar: The Last Airbender", "Jeremy Zuckerman"],
  ["Attack on Titan", "Hiroyuki Sawano"],
];

const Music = () => (
  <PageShell title="Music" subtitle="Scores worth hearing again. Each link opens a YouTube search.">
    <ul className="grid gap-3 sm:grid-cols-2">
      {TRACKS.map(([title, composer]) => (
        <li key={title}>
          <a className={`${cardClass} flex items-center gap-4 !p-4 hover:border-purple-400`} target="_blank" rel="noopener noreferrer"
            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${title} official soundtrack`)}`}>
            <Music2 className="h-6 w-6 shrink-0 text-purple-300" />
            <span><span className="block font-medium">{title}</span><span className="text-sm text-gray-400">{composer}</span></span>
          </a>
        </li>
      ))}
    </ul>
  </PageShell>
);

export default Music;
