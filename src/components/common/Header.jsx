import React, { useState, useEffect, useContext } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

function Header() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // close menu automatically when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <>
      <header className="site-header">
        <div className="container">
          <div className="row align-items-center">
            {/* Logo */}
            <div className="col-12 col-lg-3">
              <Link to="/" className="logo-link">
                <img src="/img/logo.png" alt="logo" className="logo" />
              </Link>
            </div>

            {/* Menu toggle (mobile only) */}
            <div className="col-6 d-lg-none text-end">
              <div
                className={`menu ${isMenuOpen ? "clicked" : ""}`}
                onClick={toggleMenu}
              >
                <span></span>
              </div>
            </div>

            {/* Navigation */}
            <div
              className={`col-lg-9 nav-wrapper ${isMenuOpen ? "show" : ""}`}
              id="nav"
            >
              <ul className="main d-md-flex justify-content-end mb-0">
                <li>
                  <NavLink to="/" end>Home</NavLink>
                </li>
                <li>
                  <NavLink to="/AboutPage">About</NavLink>
                </li>
                <li>
                  <NavLink to="/TeacherPage">Teachers</NavLink>
                </li>
                <li>
                  <NavLink to="/ClassPage">Classes</NavLink>
                </li>
                <li>
                  <NavLink to="/BlogPage">Blog</NavLink>
                </li>
                <li>
                  <NavLink to="/ContactPage">Contact</NavLink>
                </li>
              </ul>

              <div className="login_logout_sec">
                {!user && (
                  <NavLink to="/LoginPage" className="acc_btn">Login</NavLink>
                )}
                {user && (
                  <button onClick={handleLogout} className="acc_btn">
                    Logout
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Overlay for mobile */}
      <div
        className={`overlay ${isMenuOpen ? "active" : ""}`}
        onClick={toggleMenu}
      ></div>
    </>
  );
}

export default Header;
