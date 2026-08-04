import { useEffect, useState } from "react";

export function CollectionCard({ title, posters, delay }) {
  const [order, setOrder] = useState([0, 1, 2]);

  useEffect(() => {
    const rotate = () => {
      setOrder((prev) => [prev[2], prev[0], prev[1]]);
    };

    const cycleDuration = 8000; // 5 секунд на все карточки + 3 секунды пауза

    const start = () => {
      setTimeout(() => {
        rotate();
      }, delay);

      const interval = setInterval(() => {
        setTimeout(() => {
          rotate();
        }, delay);
      }, cycleDuration);

      return interval;
    };

    const interval = start();

    return () => clearInterval(interval);
  }, [delay]);

  return (
    <div className="collection-card">
      {order.map((index, i) => (
        <img
          key={`${title}-${index}`}
          src={posters[index]}
          alt={title}
          className={`poster poster-${i}`}
        />
      ))}

      <h3>{title}</h3>
    </div>
  );
}
