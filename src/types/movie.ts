
export interface Movie {
  id: number;
  title: string;
  kind?: "movie" | "series";
  anime?: boolean;
  trailer_key?: string;
  overview?: string;
  poster_path?: string;
  backdrop_path?: string;
  release_date?: string;
  vote_average?: number;
  genres?: string[];
  runtime?: number;
  director?: string;
  cast?: string[];
  production_companies?: string[];
}
