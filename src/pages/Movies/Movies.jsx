import { Heart, Star, Clock3, CalendarDays, Trash2 } from "lucide-react";
import { useState } from "react";
import "./Movies.scss";

export function Movies() {
  const [movies, setMovies] = useState(() => {
    const data = JSON.parse(localStorage.getItem("movies")) || [];

    return data.filter((item) => item.type === "movie");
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

  function deleteMovie(id) {
    const updatedMovies = movies.filter((movie) => movie.id !== id);
    const updatedFavorites = favorites.filter((movie) => movie.id !== id);

    setMovies(updatedMovies);
    setFavorites(updatedFavorites);

    localStorage.setItem("movies", JSON.stringify(updatedMovies));
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  }

  return (
    <section id="MoviesPage">
      <h1>Movies</h1>

      {movies.length === 0 ? (
        <div className="empty">
          <h2>No movies found</h2>
          <p>Add your first movie from the Admin panel.</p>
        </div>
      ) : (
        <div className="movies-list">
          {movies.map((movie) => (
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
                    deleteMovie(movie.id);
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
