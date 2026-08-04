import { useState } from "react";
import "./Collection.scss";
import { CollectionCard } from "./CollectionCard";

export function Collection() {
  const [active, setActive] = useState("movies");

  const collections = [
    {
      title: "Musicals",
      posters: ["/1.png", "/2.png", "/3.png"],
    },
    {
      title: "Marvel",
      posters: ["/1-1.png", "/2-1.png", "/3-1.png"],
    },
    {
      title: "DC",
      posters: ["/1-2.png", "/2-2.png", "/3-2.png"],
    },
    {
      title: "John Wick",
      posters: ["/1-3.png", "/2-3.png", "/3-3.png"],
    },
    {
      title: "Godzilla",
      posters: ["/1-4.png", "/2-4.png", "/3-4.png"],
    },
  ];

  return (
    <>
      <section id="Collection">
        <div className="container">
          <div className="Collection">
            <div className="title">
              <h2>Collection</h2>

              <div className="movie-toggle">
                <button
                  className={`tab ${active === "series" ? "active" : ""}`}
                  onClick={() => setActive("series")}
                >
                  Series
                </button>

                <button
                  className={`tab ${active === "movies" ? "active" : ""}`}
                  onClick={() => setActive("movies")}
                >
                  Movies
                </button>
              </div>
            </div>

            <div className="cards">
              {collections.map((item, index) => (
                <CollectionCard
                  key={item.title}
                  title={item.title}
                  posters={item.posters}
                  delay={index * 1000}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
