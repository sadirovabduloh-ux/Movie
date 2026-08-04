import { Play } from "lucide-react";
import "./ContinueWatching.scss";

export function ContinueWatching() {
  const continueWatching = [
    {
      id: 1,
      title: "Godzilla Minus One",
      image: "/image 149.png",
      progress: 76,
      duration: "2h 04min",
      year: 2023,
      genre: "Action",
    },
    {
      id: 2,
      title: "Kung Fu Panda 4",
      image: "/image 150.png",
      progress: 58,
      duration: "1h 34min",
      year: 2024,
      genre: "Animation",
    },
    {
      id: 3,
      title: "Killers of the Flower Moon",
      image: "/image 151.png",
      progress: 15,
      duration: "3h 26min",
      year: 2023,
      genre: "Drama",
    },
  ];
  return (
    <>
      <section id="ContinueWatching">
        <div className="container">
          <div className="ContinueWatching">
            <h2 className="title">Continue watching</h2>

            <div className="continue-cards">
              {continueWatching.map((movie) => (
                <div className="continue-card" key={movie.id}>
                  <img src={movie.image} alt={movie.title} />

                  <button className="play-btn">
                    <Play fill="white" size={26} />
                  </button>

                  <h3>{movie.title}</h3>

                  <div className="progress">
                    <div
                      className="progress-fill"
                      style={{ width: `${movie.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
