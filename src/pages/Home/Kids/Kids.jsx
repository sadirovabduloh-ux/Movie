import "./Kids.scss";

export function Kids() {
  const kids = [
    { id: "1", img: "/kids-1.png", photo: "/kids-1-1.png" },
    { id: "2", img: "/kids-2.png", photo: "/kids-2-2.png" },
    { id: "3", img: "/kids-3.png", photo: "/kids-3-3.png" },
  ];
  return (
    <>
      <section id="Kids">
        <div className="kids-content">
          <h2>Family-friendly streaming</h2>

          <p>
            Create kids profile, set parental control and choose rating levels.
          </p>
          <div className="cards">
            {kids.map((ki) => (
              <div className="card">
                <img className="main-img" src={ki.img} alt="" />

                <div className="reflection">
                  <img src={ki.photo} alt="" />
                </div>
              </div>
            ))}
          </div>

          <button>Watch the children's section</button>
        </div>
      </section>
    </>
  );
}
