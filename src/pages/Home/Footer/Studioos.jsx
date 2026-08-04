import { ChevronDown } from "lucide-react";
import { Footer } from "./Footer";
import "./Footer.scss";

export function Studioos() {
  const Studios = [
    { id: "1", img: "/Brand 1.png" },
    { id: "2", img: "/Brand 2.png" },
    { id: "3", img: "/Brand 3.png" },
    { id: "4", img: "/Brand 4.png" },
    { id: "5", img: "/Brand 5.png" },
    { id: "6", img: "/Brand 6.png" },
    { id: "7", img: "/Brand 7.png" },
    { id: "8", img: "/Brand 8.png" },
    { id: "9", img: "/Brand 9.png" },
    { id: "10", img: "/Brand 10.png" },
  ];

  const select = [
    { id: "1", name: "What is Omni ?" },
    { id: "2", name: "How do I Get Help If I Have Any Issues?" },
    { id: "3", name: "Is  Omni   Good For Kids & Families?" },
    { id: "4", name: "How much Does Omni Cost?" },
  ];

  return (
    <>
      <section id="Studioos">
        <div className="container">
          <div className="Studioos">
            <div className="footer-inputs">
              <h2 className="title">The OBO Questions Everyone`s Asking</h2>

              <div className="inputs">
                {select.map((se) => (
                  <div className="input" key={se.id}>
                    <select>
                      <option>{se.name}</option>
                    </select>

                    <ChevronDown className="arrow" size={40} />
                  </div>
                ))}
              </div>
            </div>

            <div className="footer-icons">
              <h2 className="title">Studios</h2>

              <div className="icons">
                {Studios.map((logo) => (
                  <div className="icon" key={logo.id}>
                    <img src={logo.img} alt={logo.id} />
                  </div>
                ))}
              </div>
            </div>

            <Footer />
          </div>
        </div>
      </section>
    </>
  );
}
