import "./Movies.scss";

export function Movies() {
  const categories = [
    { id: 1, title: "Drama", active: true },
    { id: 2, title: "Action", active: true },
    { id: 3, title: "Adventure", active: false },
    { id: 4, title: "Romance", active: false },
    { id: 5, title: "Fantasy", active: true },
    { id: 6, title: "Comedy", active: false },
    { id: 7, title: "Animation", active: false },
    { id: 8, title: "Thriller", active: true },
    { id: 9, title: "Mystery", active: false },
  ];

  const movies = [
    { id: 1, img: "/Movie.png", name: "Movie 1" },
    { id: 2, img: "/Movie-1.png", name: "Movie 2" },
    { id: 3, img: "/Movie-2.png", name: "Movie 3" },
    { id: 4, img: "/Movie-3.png", name: "Movie 4" },
    { id: 5, img: "/Movie-4.png", name: "Movie 5" },
    { id: 6, img: "/Movie-5.png", name: "Movie 6" },
  ];

  return (
    <section id="Movies">
      <div className="Movies">
        <div className="movies-top">
          <h2>Movies</h2>

          <a href="#">
            See More
            <span>→</span>
          </a>
        </div>

        <div className="categories">
          <button className="arrow">‹</button>

          {categories.map((item) => (
            <button key={item.id} className={item.active ? "active" : ""}>
              {item.title}
            </button>
          ))}

          <button className="arrow">›</button>
        </div>

        <div className="movie-list">
          {movies.map((item) => (
            <div className="movie-card" key={item.id}>
              <img src={item.img} alt={item.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
