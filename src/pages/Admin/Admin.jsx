import { Film, Clapperboard } from "lucide-react";
import { useState } from "react";
import "./Admin.scss";

export function Admin() {
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    image: "",
    title: "",
    rating: "",
    date: "",
    duration: "",
    genre: "",
    type: "movie",
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setError("");
  }

  function addMovie(e) {
    e.preventDefault();

    if (
      !form.image.trim() ||
      !form.title.trim() ||
      !form.rating.trim() ||
      !form.date.trim() ||
      !form.duration.trim() ||
      !form.genre.trim()
    ) {
      setError("Заполни все поля.");
      return;
    }

    const movies = JSON.parse(localStorage.getItem("movies")) || [];

    const newMovie = {
      id: Date.now(),
      image: form.image,
      title: form.title,
      rating: form.rating,
      date: form.date,
      duration: form.duration,
      genre: form.genre,
      type: form.type,
    };

    localStorage.setItem("movies", JSON.stringify([...movies, newMovie]));

    setForm({
      image: "",
      title: "",
      rating: "",
      date: "",
      duration: "",
      genre: "",
      type: "movie",
    });

    setError("");
  }

  return (
    <section id="Admin">
      <form className="admin-form" onSubmit={addMovie}>
        <h1>Admin Panel</h1>

        {error && <p className="error">{error}</p>}
        <div className="type-selector">
          <button
            type="button"
            className={form.type === "movie" ? "type-btn active" : "type-btn"}
            onClick={() => setForm({ ...form, type: "movie" })}
          >
            <Film size={22} />
            Movie
          </button>

          <button
            type="button"
            className={form.type === "series" ? "type-btn active" : "type-btn"}
            onClick={() => setForm({ ...form, type: "series" })}
          >
            <Clapperboard size={22} />
            Series
          </button>
        </div>

        <div className="inputs">
          <input
            name="image"
            value={form.image}
            onChange={handleChange}
            placeholder="Image URL: /avengers.png"
          />

          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Movie title"
          />

          <input
            name="rating"
            value={form.rating}
            onChange={handleChange}
            placeholder="Rating"
          />

          <input
            name="date"
            value={form.date}
            onChange={handleChange}
            placeholder="Release year"
          />

          <input
            name="duration"
            value={form.duration}
            onChange={handleChange}
            placeholder="Duration"
          />

          <select name="genre" value={form.genre} onChange={handleChange}>
            <option value="">Choose genre</option>

            <option value="Фантастика">Фантастика</option>
            <option value="Боевик">Боевик</option>
            <option value="Драма">Драма</option>
            <option value="Мистика">Мистика</option>
            <option value="Комедия">Комедия</option>
            <option value="Триллер">Триллер</option>
            <option value="Приключения">Приключения</option>
            <option value="Романтика">Романтика</option>
            <option value="Анимация">Анимация</option>
            <option value="Детектив">Детектив</option>
          </select>
        </div>

        <button type="submit" className="add">
          Add {form.type === "movie" ? "Movie" : "Series"}
        </button>
      </form>
    </section>
  );
}
