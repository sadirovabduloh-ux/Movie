import { ChevronRight } from "lucide-react";
import "./Footer.scss";

export function Footer() {
  const links = [
    { id: "1", name: "Get the Omni App", link: "#" },
    { id: "2", name: "Help", link: "#" },
    { id: "3", name: "Site Index", link: "#" },
    { id: "4", name: "Omni Pro", link: "#" },
    { id: "5", name: "Advertising", link: "#" },
    { id: "6", name: "Omni Developer", link: "#" },
    { id: "7", name: "Jobs", link: "#" },
    { id: "8", name: "Privacy Policy", link: "#" },
  ];

  const logo = [
    { id: "1", img: "/Facebook.png" },
    { id: "2", img: "/Instagram.png" },
    { id: "3", img: "/LinkedIn.png" },
    { id: "4", img: "/YouTube.png" },
    { id: "5", img: "/Container.png" },
  ];

  return (
    <>
      <footer id="footer">
        <div className="container">
          <div className="footer">
            <div className="footer-end">
              <div className="links">
                {links.map((li) => (
                  <a href={li.link}>
                    {li.name} <ChevronRight size={35} />
                  </a>
                ))}
              </div>

              <div className="logos">
                {logo.map((lo) => (
                  <div className="logo" key={lo.id}>
                    <img src={lo.img} alt={lo.id} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
