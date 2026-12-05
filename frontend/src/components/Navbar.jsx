import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem('customer_access_token'))
  );

  useEffect(() => {
    const updateAuth = () => {
      setIsLoggedIn(
        Boolean(localStorage.getItem('customer_access_token'))
      );
    };

    window.addEventListener('customer-auth-change', updateAuth);

    return () => {
      window.removeEventListener('customer-auth-change', updateAuth);
    };
  }, []);

  const closeMenu = () => {
    const menu = document.getElementById('gvrNavbar');

    if (menu && menu.classList.contains('show')) {
      window.bootstrap?.Collapse.getOrCreateInstance(menu).hide();
    }
  };

  const navClass = ({ isActive }) =>
    isActive ? 'nav-link active' : 'nav-link';

  return (
    <nav className="navbar navbar-expand-lg gvr-navbar sticky-top">

      <div className="container">

        <Link className="navbar-brand gvr-brand" to="/" onClick={closeMenu}>
          <span className="brand-name">
            GVR <span>SOLAR</span>
          </span>
          <small>POWERING A GREENER TOMORROW</small>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#gvrNavbar"
          aria-controls="gvrNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="gvrNavbar">

          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <NavLink to="/" end className={navClass} onClick={closeMenu}>
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/about" className={navClass} onClick={closeMenu}>
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/services" className={navClass} onClick={closeMenu}>
                Services
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/products" className={navClass} onClick={closeMenu}>
                Products
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/subsidy" className={navClass} onClick={closeMenu}>
                Subsidy
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/projects" className={navClass} onClick={closeMenu}>
                Projects
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/gallery" className={navClass} onClick={closeMenu}>
                Gallery
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/reviews" className={navClass} onClick={closeMenu}>
                Reviews
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/news" className={navClass} onClick={closeMenu}>
                News
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/contact" className={navClass} onClick={closeMenu}>
                Contact
              </NavLink>
            </li>

            {/* Customer Authentication */}
            {!isLoggedIn ? (
              <>
                <li className="nav-item">
                  <NavLink
                    to="/customer/login"
                    className={navClass}
                    onClick={closeMenu}
                  >
                    Customer Login
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink
                    to="/customer/register"
                    className={navClass}
                    onClick={closeMenu}
                  >
                    Register
                  </NavLink>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <NavLink
                  to="/customer/profile"
                  className={navClass}
                  onClick={closeMenu}
                >
                  My Profile
                </NavLink>
              </li>
            )}

            <li className="nav-item ms-lg-3">
              <Link
                to="/contact"
                className="navbar-quote-btn"
                onClick={closeMenu}
              >
                Get a Quote
                <i className="fas fa-arrow-right"></i>
              </Link>
            </li>

          </ul>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;