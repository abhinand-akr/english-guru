import { useState } from "react";
import { openWhatsApp } from "../utils/whatsapp";
import logo from "../assets/logo.png";
import "../Styles/Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleEnroll = () => {
    openWhatsApp("Hi! I'd like to enroll at English Guru. Please share more details.");
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <img src={logo} alt="English Guru" className="logo-img" />
        <span className="logo-text">English<span>Guru</span></span>
      </div>
      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li><a href="#courses">Courses</a></li>
        <li><a href="#levels">Levels</a></li>
        <li><a href="#contact">Contact</a></li>
        <li>
          <button className="nav-cta" onClick={handleEnroll}>Enroll Now</button>
        </li>
      </ul>
      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span></span><span></span><span></span>
      </button>
    </nav>
  );
}
