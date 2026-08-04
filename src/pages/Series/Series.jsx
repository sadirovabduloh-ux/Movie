import { Heart, Star, Clock3, CalendarDays, Trash2 } from "lucide-react";
import { useState } from "react";
import "./Series.scss";

export function Series() {
  const [series, setSeries] = useState(() => {
    const data = JSON.parse(localStorage.getItem("movies")) || [];
    return data.filter((item) => item.type === "series");
  });

  const [favorites, setFavorites] = useState(
    () => JSON.parse(localStorage.getItem("favorites")) || [],
  );

  function isFavorite(id) {
    return favorites.some((item) => item.id === id);
  }

  function toggleFavorite(movie) {
    let updatedFavorites;

    if (isFavorite(movie.id)) {
      updatedFavorites = favorites.filter((item) => item.id !== movie.id);
    } else {
      updatedFavorites = [...favorites, movie];
    }

    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  }

  function deleteSeries(id) {
    const all = JSON.parse(localStorage.getItem("movies")) || [];

    const updatedAll = all.filter((item) => item.id !== id);

    const updatedSeries = series.filter((item) => item.id !== id);

    const updatedFavorites = favorites.filter((item) => item.id !== id);

    localStorage.setItem("movies", JSON.stringify(updatedAll));
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));

    setSeries(updatedSeries);
    setFavorites(updatedFavorites);
  }

  return (
    <section id="SeriesPage">
      <h1>Series</h1>

      {series.length === 0 ? (
        <div className="empty">
          <h2>No series found</h2>
          <p>Add your first series from Admin Panel.</p>
        </div>
      ) : (
        <div className="movies-list">
          {series.map((movie) => (
            <div className="movie-card" key={movie.id}>
              <div className="poster">
                <img src={movie.image} alt={movie.title} />

                <button
                  className={
                    isFavorite(movie.id) ? "like-btn active" : "like-btn"
                  }
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(movie);
                  }}
                >
                  <Heart
                    size={22}
                    fill={isFavorite(movie.id) ? "currentColor" : "none"}
                  />
                </button>

                <button
                  className="delete-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteSeries(movie.id);
                  }}
                >
                  <Trash2 size={20} />
                </button>

                <div className="movie-overlay">
                  <div className="movie-info">
                    <h3>{movie.title}</h3>

                    <div className="movie-meta">
                      <span>
                        <Star size={15} fill="#FFD700" color="#FFD700" />
                        {movie.rating}
                      </span>

                      <span>{movie.genre}</span>
                    </div>

                    <div className="movie-bottom">
                      <p>
                        <Clock3 size={14} />
                        {movie.duration}
                      </p>

                      <p>
                        <CalendarDays size={14} />
                        {movie.date}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
