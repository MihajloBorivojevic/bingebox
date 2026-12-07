"use client";

import { useAppContext } from "@/contexts/AppContext";
import TopNav from "./TopNav";
import Hero from "./Hero";
import MovieRow from "./MovieRow";

import type { Catalog } from "@/lib/queries";

export default function HomeClient({
  trending,
  featuredMovies,
  continueWatching,
  popularMovies,
  tvShows,
}: Catalog) {
const {
  selectedSection,

  searchTerm,
  setSearchTerm,

  selectedGenre,
  setSelectedGenre,

  selectedRating,
  setSelectedRating,

  sortBy,
  setSortBy,
} = useAppContext();

  const allMovies = [
    ...trending,
    ...popularMovies,
    ...continueWatching,
    ...tvShows,
  ];

  const uniqueMovies = allMovies.filter(
    (movie, index, self) =>
      index ===
      self.findIndex(
        (m) => m.title === movie.title
      )
  );
  const filteredMovies = uniqueMovies.filter((movie) => {
  const matchesSearch =
    movie.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

  const matchesGenre =
    selectedGenre === "All" ||
    movie.genre === selectedGenre;

  const matchesRating =
  selectedRating === "All" ||
  (movie.imdbRating ?? 0) >=
    Number(selectedRating);

  return (
    matchesSearch &&
    matchesGenre &&
    matchesRating
  );
});

const sortedMovies = [...filteredMovies];

  if (sortBy === "newest") {
    sortedMovies.sort(
      (a, b) => b.year - a.year
    );
  }

  if (sortBy === "oldest") {
    sortedMovies.sort(
      (a, b) => a.year - b.year
    );
  }

  if (sortBy === "rating") {
    sortedMovies.sort(
      (a, b) =>
        (b.imdbRating ?? 0) -
        (a.imdbRating ?? 0)
    );
  }

  if (sortBy === "az") {
    sortedMovies.sort(
      (a, b) =>
        a.title.localeCompare(b.title)
    );
  }


  return (
    <>
      <TopNav
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedGenre={selectedGenre}
        setSelectedGenre={setSelectedGenre}
        selectedRating={selectedRating}
        setSelectedRating={setSelectedRating}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

     {selectedSection === "home" && (
      <>
        {searchTerm ||
          selectedGenre !== "All" ||
          selectedRating !== "All" || 
          sortBy !== "default" ? (
          <MovieRow
            title={`Results (${filteredMovies.length})`}
            // movies={filteredMovies}
            movies={sortedMovies}
          />
        ) : (
          <>
            <Hero movies={featuredMovies} />

            <MovieRow
              title="Continue Watching"
              movies={continueWatching}
            />

            <MovieRow
              title="Trending Now"
              movies={trending}
            />

            <MovieRow
              title="Popular Movies"
              movies={popularMovies}
            />

            <MovieRow
              title="TV Shows"
              movies={tvShows}
            />
          </>
        )}
      </>
    )}

    {selectedSection === "movies" && (
      <MovieRow
        title="Movies"
        movies={sortedMovies.filter(
          (movie) => movie.type === "movie"
        )}
      />
    )}

    {selectedSection === "tv" && (
      <MovieRow
        title="TV Shows"
        movies={sortedMovies.filter(
          (movie) => movie.type === "tv"
        )}
      />
    )}

    </>
  );
}