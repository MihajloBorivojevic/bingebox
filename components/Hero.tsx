"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FeaturedMovie } from "@/types/movie";

type HeroProps = {
  movies: FeaturedMovie[];
};

export default function Hero({ movies }: HeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const movie = movies[currentIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === movies.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [movies.length]);

  return (
    <section className="hero">
      
      <Image
        key={movie.image}
        src={movie.image}
        alt={movie.title}
        fill
        priority
        className="hero-image"
        style={{
            objectFit: "cover",
        }}
      />

      <div className="hero-content">
        <div className="hero-eyebrow">
          Featured Tonight
        </div>

        <h1 className="hero-title">
          {movie.title}
        </h1>

        <div className="hero-meta">
          <span>{movie.year}</span>

          <span className="dot"></span>

          <span>{movie.duration}</span>

          <span className="dot"></span>

          <span>⭐ {movie.imdbRating}</span>

          <span className="dot"></span>

          <span>{movie.genre}</span>
        </div>

        <p className="hero-desc">
          {movie.description}
        </p>

        <div className="hero-actions">
          <button className="btn-play">
            ▶ Watch Now
          </button>

          <button className="btn-list">
            + Add to List
          </button>
        </div>
      </div>

      <div className="hero-dots">
        {movies.map((_, index) => (
          <span
            key={index}
            className={
              index === currentIndex
                ? "active"
                : ""
            }
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </section>
  );
}