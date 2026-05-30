import { Link, NavLink } from "react-router-dom";
import "./Header.scss";
import { Search } from "lucide-react";
import { FaBell, FaUser, FaMoon } from "react-icons/fa";

const nav = [
  { id: 1, Link: "/", title: "Home" },
  { id: 2, Link: "/movies", title: "Movies" },
  { id: 3, Link: "/Favorites", title: "Favorites" },
  { id: 4, Link: "/series", title: "Series" },
  { id: 5, Link: "/collection", title: "Collection" },
];

export function Header() {
  return (
    <header id="Header">
      <div className="container">
        <div className="header">
          <Link to="/">
            <img src="/Logo-Dark.svg" alt="logo" />
          </Link>
          <nav className="nav">
            <ul>
              {nav.map((item) => (
                <li key={item.id}>
                  <NavLink to={item.Link}>{item.title}</NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="icons">
            <Link to="/search">
              <Search size={40} strokeWidth={2} />
            </Link>

            <Link to="/notifications" className="notification">
              <FaBell />
              <span></span>
            </Link>

            <Link to="/admin">
              <FaUser />
            </Link>

            <FaMoon />
          </div>
        </div>
      </div>
    </header>
  );
}
