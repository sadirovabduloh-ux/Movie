import { useState } from "react";
import { CollectionCard } from "../Home/Collection/CollectionCard";
import { Hero } from "../Home/Hero/Hero";
import "./Collectioni.scss";
import { Footer } from "../Home/Footer/Footer";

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
    {
      title: "Die Hard",
      posters: ["/1-5.png", "/2-5.png", "/3-5.png"],
    },
    {
      title: "Star Wars",
      posters: ["/1-6.png", "/2-6.png", "/3-6.png"],
    },
    {
      title: "Harry Potter",
      posters: ["/1-7.png", "/2-7.png", "/3-7.png"],
    },
    {
      title: "The Nun",
      posters: ["/1-8.png", "/2-8.png", "/3-8.png"],
    },
    {
      title: "Insidious",
      posters: ["/1-9.png", "/2-9.png", "/3-9.png"],
    },
  ];

  return (
    <>
      <div>
        <Hero />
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
        <Footer />
      </div>
    </>
  );
}
