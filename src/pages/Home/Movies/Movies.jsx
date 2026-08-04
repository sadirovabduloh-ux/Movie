import { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import "./Movies.scss";

export function Movies() {
  const categories = [
    "Фантастика",
    "Боевик",
    "Драма",
    "Мистика",
    "Комедия",
    "Триллер",
    "Приключения",
    "Романтика",
    "Анимация",
    "Детектив",
  ];

  const defaultMovies = [
    { id: 1, img: "/Movie.png", title: "Movie 1", rating: 9.8 },
    { id: 2, img: "/Movie-1.png", title: "Movie 2", rating: 9.7 },
    { id: 3, img: "/Movie-2.png", title: "Movie 3", rating: 9.6 },
    { id: 4, img: "/Movie-3.png", title: "Movie 4", rating: 9.5 },
    { id: 5, img: "/Movie-4.png", title: "Movie 5", rating: 9.4 },
    { id: 6, img: "/Movie-5.png", title: "Movie 6", rating: 9.3 },
  ];

  const [activeGenres, setActiveGenres] = useState([]);

  const allItems = JSON.parse(localStorage.getItem("movies")) || [];

  const movies = allItems.filter((item) => item.type === "movie");

  function toggleGenre(genre) {
    if (activeGenres.includes(genre)) {
      setActiveGenres(activeGenres.filter((g) => g !== genre));
    } else {
      setActiveGenres([...activeGenres, genre]);
    }
  }

  const filteredMovies = useMemo(() => {
    if (movies.length === 0) return defaultMovies;

    let result = [...movies];

    if (activeGenres.length > 0) {
      result = result.filter((item) => activeGenres.includes(item.genre));
    }

    return result
      .sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating))
      .slice(0, 6);
  }, [movies, activeGenres]);

  return (
    <section id="Movies">
      <div className="Movies">
        <div className="movies-top">
          <h2>Movies</h2>

          <NavLink to="/movies">
            See More
            <span>→</span>
          </NavLink>
        </div>

        <div className="categories">
          {categories.map((genre) => (
            <button
              key={genre}
              className={activeGenres.includes(genre) ? "active" : ""}
              onClick={() => toggleGenre(genre)}
            >
              {genre}
            </button>
          ))}
        </div>

        <div className="movie-list">
          {filteredMovies.map((item) => (
            <div className="card" key={item.id}>
              <img src={item.image || item.img} alt={item.title || item.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
