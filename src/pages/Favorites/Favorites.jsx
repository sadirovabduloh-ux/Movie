import { useState } from "react";
import { Heart, Trash2, Clock3, CalendarDays, Star } from "lucide-react";
import "./Favorites.scss";

export function Favorites() {
  const [favorites, setFavorites] = useState(
    () => JSON.parse(localStorage.getItem("favorites")) || [],
  );

  function removeFavorite(id) {
    const updatedFavorites = favorites.filter((movie) => movie.id !== id);

    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  }

  function clearFavorites() {
    localStorage.removeItem("favorites");
    setFavorites([]);
  }

  return (
    <section id="FavoritesPage">
      <div className="favorites-top">
        <div>
          <h1>Favorites</h1>
          <p>{favorites.length} liked movies</p>
        </div>

        {favorites.length > 0 && (
          <button className="clear-btn" onClick={clearFavorites}>
            <Trash2 size={18} />
            Clear All
          </button>
        )}
      </div>

      {favorites.length === 0 ? (
        <div className="empty">
          <h2>No favorite movies yet</h2>
          <p>Go to Movies and press the heart button.</p>
        </div>
      ) : (
        <div className="favorites-list">
          {favorites.map((movie) => (
            <div className="favorite-row" key={movie.id}>
              <img src={movie.image} alt={movie.title} />
              <div className="favorite-info">
                <div className="info-top">
                  <div>
                    <h2>{movie.title}</h2>
                    <p className="genre">{movie.genre}</p>
                  </div>
                  <button
                    className="favorite-btn"
                    onClick={() => removeFavorite(movie.id)}
                  >
                    <Heart size={24} fill="currentColor" />
                  </button>
                </div>
                <div className="meta">
                  <span>
                    <Star size={15} fill="#FFD700" color="#FFD700" />
                    {movie.rating}
                  </span>
                  <span>
                    <Clock3 size={17} />
                    {movie.duration}
                  </span>
                  <span>
                    <CalendarDays size={17} />
                    Год: {movie.date}
                  </span>
                </div>
                <p className="desc">
                  This movie is saved in your favorite list. You can remove it
                  anytime by pressing the heart button.
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
