import { Routes, Route } from "react-router-dom";
import { Header } from "./components/header/Header";
import "./index.scss";

import { Home } from "./pages/Home/Home";
import { Favorites } from "./pages/Favorites/Favorites";
import { Movies } from "./pages/Movies/Movies";
import { Series } from "./pages/Series/Series";
import { Collection } from "./pages/Collection/Collection";

import { SearchPage } from "./pages/SearchPage/SearchPage";
import { Notifications } from "./pages/Notifications/Notifications";
import { Admin } from "./pages/Admin/Admin";

export default function App() {
  return (
    <>
      <div className="box">
        <div className="wrapper">
          <div className="frame">
            <Header />
          </div>
        </div>

        <div className="box-r">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/series" element={<Series />} />
            <Route path="/collection" element={<Collection />} />

            <Route path="/search" element={<SearchPage />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/Admin" element={<Admin />} />
          </Routes>
        </div>
      </div>
    </>
  );
}
