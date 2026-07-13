import { Link } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="container nav-container">

        <h2 className="logo">
          🌙 DreamSpace
        </h2>

        <ul className="nav-links">

          <li><Link to="/">Home</Link></li>

          <li><Link to="/about">About</Link></li>

          <li><Link to="/services">Services</Link></li>

          <li><Link to="/contact">Contact</Link></li>

        </ul>

        <button className="nav-btn">
          Start Journey
        </button>

      </div>
    </nav>
  );
}

export default Navbar;