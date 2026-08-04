import { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import "./Series.scss";

export function Series() {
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

  const defaultSeries = [
    { id: 1, img: "/Series.png", title: "Series 1", rating: 9.8 },
    { id: 2, img: "/Series-1.png", title: "Series 2", rating: 9.7 },
    { id: 3, img: "/Series-2.png", title: "Series 3", rating: 9.6 },
    { id: 4, img: "/Series-3.png", title: "Series 4", rating: 9.5 },
    { id: 5, img: "/Series-4.png", title: "Series 5", rating: 9.4 },
    { id: 6, img: "/Series-5.png", title: "Series 6", rating: 9.3 },
  ];

  const [activeGenres, setActiveGenres] = useState([]);

  const allItems = JSON.parse(localStorage.getItem("movies")) || [];

  const series = allItems.filter((item) => item.type === "series");

  function toggleGenre(genre) {
    if (activeGenres.includes(genre)) {
      setActiveGenres(activeGenres.filter((g) => g !== genre));
    } else {
      setActiveGenres([...activeGenres, genre]);
    }
  }

  const filteredSeries = useMemo(() => {
    if (series.length === 0) return defaultSeries;

    let result = [...series];

    if (activeGenres.length > 0) {
      result = result.filter((item) =>
        activeGenres.includes(item.genre)
      );
    }

    return result
      .sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating))
      .slice(0, 6);
  }, [series, activeGenres]);

  return (
    <section id="Series">
      <div className="Series">
        <div className="series-top">
          <h2>Series</h2>

          <NavLink to="/seriespage">
            See More
            <span>→</span>
          </NavLink>
        </div>

        <div className="categories">
          {categories.map((genre) => (
            <button
              key={genre}
              onClick={() => toggleGenre(genre)}
              className={activeGenres.includes(genre) ? "active" : ""}
            >
              {genre}
            </button>
          ))}
        </div>

        <div className="movie-list">
          {filteredSeries.map((item) => (
            <div className="card" key={item.id}>
              <img
                src={item.image || item.img}
                alt={item.title || item.name}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}