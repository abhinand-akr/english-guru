import logo from "../assets/logo.png";
import "../Styles/Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="foot-logo">
        <img src={logo} alt="English Guru" className="foot-logo-img" />
        <span>English<span>Guru</span></span>
      </div>
      <div className="foot-links">
        <a href="#courses">Courses</a>
        <a href="#levels">Levels</a>
        <a href="#about">About</a>
        <a href="#enroll">Contact</a>
        <a href="#">Privacy</a>
      </div>
      <div className="foot-copy">© 2025 English Guru. All rights reserved.</div>
    </footer>
  );
}
