import { ArrowRight } from "lucide-react";
import { FaPlay } from "react-icons/fa";
import "./Hero.scss"

export function Hero() {
  return (
    <>
      <section id="hero">
        <div className="container">
          <div className="hero">
            <div className="hero-content">
              <div className="hero-content-text">
                <h1>Mission Impossible</h1>
                <h2>
                  Dead Reckoning <span>(Part One)</span>
                </h2>
                <p>
                  With the price on his head ever increasing, legendary hit man
                  John Wick takes his fight against the High Table global as he
                  seeks out the most powerful players in the underworld, from
                  New York to Paris to Japan to Berlin.
                </p>
              </div>
              <div className="hero-content-rates">
                <img src="/rates.svg" alt="rates" />
                <img src="/imd.svg" alt="imd" />
                <img src="/name.svg" alt="name" />
              </div>
              <div className="hero-content-btns">
                <button>
                  <FaPlay />
                  Watch Movie
                </button>
                <button className="btn">
                  More Info
                  <ArrowRight />
                </button>
              </div>
            </div>
            <div className="hero-poster">
              <img src="/Poster.png" alt="Poster" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
