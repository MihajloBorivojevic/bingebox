import { supabase } from "@/lib/supabase";
import { Movie, FeaturedMovie } from "@/types/movie";

type TitleRow = {
  section: string;
  title: string;
  sub: string;
  image: string;
  genre: string;
  year: number;
  type: "movie" | "tv";
  imdb_rating: number | null;
  duration: string | null;
  description: string | null;
  badge: string | null;
  progress: number | null;
};

type FeaturedRow = {
  title: string;
  year: string;
  duration: string;
  imdb_rating: number;
  genre: string;
  image: string;
  description: string;
};

export type Catalog = {
  continueWatching: Movie[];
  trending: Movie[];
  popularMovies: Movie[];
  tvShows: Movie[];
  featuredMovies: FeaturedMovie[];
};

const toMovie = (r: TitleRow): Movie => ({
  title: r.title,
  sub: r.sub,
  image: r.image,
  genre: r.genre,
  year: r.year,
  type: r.type,
  imdbRating: r.imdb_rating ?? undefined,
  duration: r.duration ?? undefined,
  description: r.description ?? undefined,
  badge: r.badge ?? undefined,
  progress: r.progress ?? undefined,
});

export async function getCatalog(): Promise<Catalog> {
  const [titles, featured] = await Promise.all([
    supabase
      .from("titles")
      .select("*")
      .order("section")
      .order("position"),
    supabase
      .from("featured_movies")
      .select("*")
      .order("position"),
  ]);

  if (titles.error) throw new Error(titles.error.message);
  if (featured.error) throw new Error(featured.error.message);

  const rows = titles.data as TitleRow[];
  const bySection = (s: string) =>
    rows.filter((r) => r.section === s).map(toMovie);

  return {
    continueWatching: bySection("continue_watching"),
    trending: bySection("trending"),
    popularMovies: bySection("popular_movies"),
    tvShows: bySection("tv_shows"),
    featuredMovies: (featured.data as FeaturedRow[]).map((r) => ({
      title: r.title,
      year: r.year,
      duration: r.duration,
      imdbRating: r.imdb_rating,
      genre: r.genre,
      image: r.image,
      description: r.description,
    })),
  };
}
