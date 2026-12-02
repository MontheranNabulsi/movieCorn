import { Movie } from "@/types/movie";

/** Opens the movie's trailer on YouTube in a new tab (falls back to a YouTube search). */
export const openTrailer = (movie: Movie) => {
  const url = movie.trailer_key
    ? `https://www.youtube.com/watch?v=${movie.trailer_key}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(`${movie.title} official trailer`)}`;
  window.open(url, "_blank", "noopener,noreferrer");
};
