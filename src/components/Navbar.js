// Navigation component for college website
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="brand">
        <Link to="/">College Portal</Link>
      </div>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/faculty">Faculty</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}

export default Navbar;
