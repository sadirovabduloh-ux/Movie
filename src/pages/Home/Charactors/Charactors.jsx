import "./Charactors.scss"

export function Charactors() {
  const actors = [
    {
      id: 1,
      name: "Christopher Nolan",
      image: "/director-1.png",
    },
    {
      id: 2,
      name: "Martin Scorsese",
      image: "/director-2.png",
    },
    {
      id: 3,
      name: "James Cameron",
      image: "/director-3.png",
    },
    {
      id: 4,
      name: "Quentin Tarantino",
      image: "/director-4.png",
    },
    {
      id: 5,
      name: "Denis Villeneuve",
      image: "/director-5.png",
    },
    {
      id: 6,
      name: "Ridley Scott",
      image: "/director-6.png",
    },
    {
      id: 7,
      name: "Ridley Scott",
      image: "/director-7.png",
    },
  ];

  return (
    <>
      <section id="Charactors">
        <div className="container">
          <div className="Charactors">
            <h2 className="title">Charactors</h2>

            <div className="directors">
              <div className="actors">
                {actors.map((actor) => (
                  <div className="actor-card" key={actor.id}>
                    <img src={actor.image} alt={actor.name} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
