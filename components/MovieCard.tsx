import { Movie } from "@/types/movie";
import Image from "next/image";

type MovieCardProps = Movie;

export default function MovieCard({
  title,
  sub,
  imdbRating,
  image,
  badge,
  progress,
}: MovieCardProps) {
  return (
    <div className="card">
      <div className="card-poster">
  <Image
    src={image}
    alt={title}
    fill
    sizes="180px"
    style={{
      objectFit: "cover",
    }}
  />

  {badge && (
    <span className="card-badge">
      {badge}
    </span>
  )}

  <div className="card-play">
    ▶
  </div>

  <div className="card-info">
    <div className="card-name">
      {title}
    </div>

    <div className="card-sub">
      {sub} ⭐ {imdbRating}
    </div>

    {progress && (
      <div className="progress-track">
        <div
          className="progress-fill"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>
    )}
  </div>
</div>
    </div>
  );
}