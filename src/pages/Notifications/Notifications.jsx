import { Link } from "react-router-dom";

export function Notifications() {
  return (
    <div className="not-found">
      <div className="con">
        <h1>Error 404</h1>
        <h2>Notifications unavailable now</h2>
        <Link to="/">
          <button>Home</button>
        </Link>
      </div>
    </div>
  );
}
