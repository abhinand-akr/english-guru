import { useState } from "react";
import { openWhatsApp } from "../utils/whatsapp";
import ThemeToggle from "../Components/ui/ThemeToggle";
import logo from "../assets/logo.png";
import "./Navbar.css";

export default function Navbar({ setPage, currentPage }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleEnroll = () => {
    openWhatsApp("Hi! I'd like to enroll at English Guru. Please share more details.");
  };

  const navigate = (pg) => {
    setPage(pg);
    setMenuOpen(false);
  };

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="logo" onClick={() => navigate("home")} style={{ cursor: "pointer" }}>
        <img src={logo} alt="English Guru" className="logo-img" />
        <span className="logo-text">English<span>Guru</span></span>
      </div>

      <ul className={`nav-links ${menuOpen ? "open" : ""}`} role="menubar">
        <li role="none">
          <a
            href="#"
            className={currentPage === "levels" ? "nav-active" : ""}
            onClick={(e) => { e.preventDefault(); navigate("levels"); }}
            role="menuitem"
          >
            Courses
          </a>
        </li>
        <li role="none">
          <a href="#features" onClick={() => navigate("home")} role="menuitem">Features</a>
        </li>
        <li role="none">
          <a href="#testimonials" onClick={() => navigate("home")} role="menuitem">Testimonials</a>
        </li>
        <li role="none">
          <a href="#contact" onClick={() => navigate("home")} role="menuitem">Contact</a>
        </li>
        <li role="none">
          <button className="nav-cta btn btn-primary" onClick={handleEnroll} role="menuitem">
            Enroll Now
          </button>
        </li>
      </ul>

      <div className="nav-actions">
        <ThemeToggle />
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="nav-links" aria-label={menuOpen ? "Close menu" : "Open menu"}>
          <span className={menuOpen ? "open" : ""}></span>
          <span className={menuOpen ? "open" : ""}></span>
          <span className={menuOpen ? "open" : ""}></span>
        </button>
      </div>
    </nav>
  );
}