import { Movie } from "@/types/movie";
import { getCurrentSettings } from "@/lib/auth";

/** Opens the movie's trailer on YouTube (falls back to a YouTube search). */
export const openTrailer = (movie: Movie) => {
  const url = movie.trailer_key
    ? `https://www.youtube.com/watch?v=${movie.trailer_key}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(`${movie.title} official trailer`)}`;
  if (getCurrentSettings().trailersNewTab) window.open(url, "_blank", "noopener,noreferrer");
  else window.location.assign(url);
};
