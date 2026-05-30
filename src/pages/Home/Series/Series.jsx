import "./Series.scss";

export function Series() {
  const categories = [
    { id: 1, title: "Drama", active: false },
    { id: 2, title: "Action", active: true },
    { id: 3, title: "Adventure", active: true },
    { id: 4, title: "Romance", active: false },
    { id: 5, title: "Fantasy", active: true },
    { id: 6, title: "Comedy", active: false },
    { id: 7, title: "Animation", active: false },
    { id: 8, title: "Thriller", active: true },
    { id: 9, title: "Mystery", active: false },
    { id: 9, title: "historical", active: false },
    { id: 10, title: "Animation", active: false },
  ];

  const series = [
    { id: 1, img: "/Series.png", name: "Series 1" },
    { id: 2, img: "/Series-1.png", name: "Series 2" },
    { id: 3, img: "/Series-2.png", name: "Series 3" },
    { id: 4, img: "/Series-3.png", name: "Series 4" },
    { id: 5, img: "/Series-4.png", name: "Series 5" },
    { id: 6, img: "/Series-5.png", name: "Series 6" },
  ];

  return (
    <section id="Series">
      <div className="Series">
        <div className="series-top">
          <h2>Series</h2>

          <a href="#">
            See More
            <span>→</span>
          </a>
        </div>

        <div className="categories">
          <button className="arrow">‹</button>
          <div className="btn">
            {categories.map((item) => (
              <button key={item.id} className={item.active ? "active" : ""}>
                {item.title}
              </button>
            ))}
          </div>

          <button className="arrow">›</button>
        </div>

        <div className="movie-list">
          {series.map((item) => (
            <div className="movie-card" key={item.id}>
              <img src={item.img} alt={item.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
