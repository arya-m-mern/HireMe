import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <span>💜</span> HireMe
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/jobs">Find Jobs</Link>
        <Link to="/login">Login</Link>
        <Link to="/register" className="nav-register">
          Get Started
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
