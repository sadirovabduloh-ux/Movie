import { useNavigate } from "react-router-dom";
import "./Trends.scss";

export function Trends() {
  const navigate = useNavigate();

  const defaultMovies = [
    { id: 1, img: "/Trends.png", name: "Trends" },
    { id: 2, img: "/Trends-1.png", name: "Trends-1" },
    { id: 3, img: "/Trends-2.png", name: "Trends-2" },
    { id: 4, img: "/Trends-3.png", name: "Trends-3" },
    { id: 5, img: "/Trends-4.png", name: "Trends-4" },
  ];

  const movies = JSON.parse(localStorage.getItem("movies")) || [];

  const topMovies =
    movies.length > 0
      ? [...movies]
          .sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating))
          .slice(0, 5)
      : defaultMovies;

  function openContent(item) {
    if (item.type === "series") {
      navigate("/series");
    } else {
      navigate("/movies");
    }
  }

  return (
    <section id="Trends">
      <div className="container">
        <div className="Trends">
          <h2>Trends</h2>
          <div className="imgs">
            {topMovies.map((item) => (
              <div
                className="card"
                key={item.id}
                onClick={() => openContent(item)}
              >
                <img
                  src={item.image || item.img}
                  alt={item.title || item.name}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
