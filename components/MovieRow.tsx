import MovieCard from "./MovieCard";
import { Movie } from "@/types/movie";

type MovieRowProps = {
  title: string;
  movies: Movie[];
};

export default function MovieRow({
  title,
  movies,
}: MovieRowProps) {
  return (
    <section className="row-section">
      <div className="row-header">
        <h2 className="row-title">
          {title}
        </h2>

        <a className="row-viewall" href="#">
          View all
        </a>
      </div>

      <div className="row-track">
        {movies.map((movie, index) => (
          <MovieCard
            key={`${movie.title}-${movie.sub}-${index}`}
            {...movie}
          />
        ))}
      </div>
    </section>
  );
}