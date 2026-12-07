type TopNavProps = {
  searchTerm: string;
  setSearchTerm: (value: string) => void;

  selectedGenre: string;
  setSelectedGenre: (value: string) => void;

  selectedRating: string;
  setSelectedRating: (value: string) => void;

  sortBy: string;
  setSortBy: (value: string) => void;

};

export default function TopNav({
  searchTerm,
  setSearchTerm,
  selectedGenre,
  setSelectedGenre,
  selectedRating,
  setSelectedRating,
  sortBy,
  setSortBy,

}: TopNavProps) {
  const genres = [
  "All",
  "Action",
  "Adventure",
  "Drama",
  "Comedy",
  "Thriller",
  "Sci-Fi",
  "Horror",
  "Fantasy",
  "Mystery",
  "Animation",
  ];
  const hasActiveFilters =
  searchTerm ||
  selectedGenre !== "All" ||
  selectedRating !== "All" ||
  sortBy !== "default";
  
  return (
    <header className="topnav">
      <nav className="genre-list">
        {genres.map((genre) => (
          <button
            key={genre}
            className={
              selectedGenre === genre
                ? "genre-item active"
                : "genre-item"
            }
            onClick={() => {
              setSelectedGenre(genre);
            }}
          >
            {genre}
          </button>
        ))}
      </nav>

      <div className="topnav-actions">
        
        <div className="search-box">
           <span>🔍</span>

          <input
            type="text"
            placeholder="Search movies..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
          />
        </div>

        <select
          value={selectedRating}
          onChange={(e) => {
            console.log("Rating:", e.target.value);
            setSelectedRating(e.target.value)
          }}
        >
          <option value="All">
            All Ratings
          </option>

          <option value="7">
            7.0+
          </option>

          <option value="8">
            8.0+
          </option>

          <option value="8.5">
            8.5+
          </option>

          <option value="9">
            9.0+
          </option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => {
            console.log("SORT:", e.target.value);
            setSortBy(e.target.value)
          }}
        >
          <option value="default">
            Sort By
          </option>

          <option value="newest">
            Newest
          </option>

          <option value="oldest">
            Oldest
          </option>

          <option value="rating">
            Highest Rated
          </option>

          <option value="az">
            A-Z
          </option>
        </select>

        {hasActiveFilters && (
          <button
            className="nav-item"
            onClick={() => {
              setSearchTerm("");
              setSelectedGenre("All");
              setSelectedRating("All");
              setSortBy("default");
            }}
          >
            ✕ Clear Filters
          </button>
        )}


        <div className="avatar">M</div>
      </div>
    </header>
  );
}