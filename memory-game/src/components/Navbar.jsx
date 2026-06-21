import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand fw-bold" to="/">
        Memory Match
      </Link>

      <div className="navbar-nav">
        <Link className="nav-link" to="/">
          Home
        </Link>
        <Link className="nav-link" to="/setup">
          Setup
        </Link>
        <Link className="nav-link" to="/game">
          Game
        </Link>
        <Link className="nav-link" to="/result">
          Result
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;