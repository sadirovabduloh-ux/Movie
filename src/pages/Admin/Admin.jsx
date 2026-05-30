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
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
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
      setError("Заполни все поля и выбери жанр");
      return;
    }

    const movies = JSON.parse(localStorage.getItem("movies")) || [];

    const newMovie = {
      id: Date.now(),
      ...form,
    };

    localStorage.setItem("movies", JSON.stringify([...movies, newMovie]));

    setForm({
      image: "",
      title: "",
      rating: "",
      date: "",
      duration: "",
      genre: "",
    });

    setError("");
  }

  return (
    <section id="Admin">
      <form className="admin-form" onSubmit={addMovie}>
        <h1>Admin Panel</h1>

        {error && <p className="error">{error}</p>}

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
            placeholder="Rating: 8.8/10"
          />

          <input
            name="date"
            value={form.date}
            onChange={handleChange}
            placeholder="2018"
          />

          <input
            name="duration"
            value={form.duration}
            onChange={handleChange}
            placeholder="2HR 09MIN"
          />

          <select name="genre" value={form.genre} onChange={handleChange}>
            <option value="">Выбери жанр</option>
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

        <button type="submit">Add Movie</button>
      </form>
    </section>
  );
}
