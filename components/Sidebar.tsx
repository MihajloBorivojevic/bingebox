"use client";

import { useAppContext } from "@/contexts/AppContext";

export default function Sidebar() {
  const {
    selectedSection,
    setSelectedSection,

    setSearchTerm,
    setSelectedGenre,
    setSelectedRating,
    setSortBy,
  } = useAppContext();

  const handleLogoClick = () => {
    setSelectedSection("home");
    setSearchTerm("");
    setSelectedGenre("All");
    setSelectedRating("All");
    setSortBy("default");
  };

  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-name">BingeBox</span>
      </div>

      <nav className="nav-group">
        <button
          className={
            selectedSection === "home"
              ? "nav-item active"
              : "nav-item"
          }
          onClick={() => setSelectedSection("home")}
        >
          Home
        </button>

        <button
          className={
            selectedSection === "movies"
              ? "nav-item active"
              : "nav-item"
          }
          onClick={() => setSelectedSection("movies")}
        >
          Movies
        </button>

        <button
          className={
            selectedSection === "tv"
              ? "nav-item active"
              : "nav-item"
          }
          onClick={() => setSelectedSection("tv")}
        >
          TV Shows
        </button>

        <a className="nav-item" href="#">
          Live TV
        </a>

        <a className="nav-item" href="#">
          Sports
        </a>

        <a className="nav-item" href="#">
          Kids
        </a>

        <a className="nav-item" href="#">
          My List
        </a>
      </nav>

      <div className="sidebar-bottom">
        <a className="nav-item" href="#">
          Settings
        </a>
      </div>
    </aside>
  );
}