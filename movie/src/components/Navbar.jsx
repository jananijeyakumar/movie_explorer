import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="navbar-container">

        <div className="logo">
          Movie<span>Explorer</span>
        </div>

        <div className="nav-links">

          <Link to="/">
            Home
          </Link>

          <Link to="/movies">
            Movies
          </Link>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;