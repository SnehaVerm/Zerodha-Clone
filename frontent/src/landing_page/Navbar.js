import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const dashboardURL =
    "https://zerodha-dashboard-yhct.onrender.com";

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <nav className="navbar custom-navbar" ref={menuRef}>
      <div className="container responsive-nav">

        {/* Logo */}

        <Link className="navbar-brand" to="/" onClick={closeMenu}>
          <img
            src="/media/logo.svg"
            className="nav-logo"
            alt="Zerodha Logo"
          />
        </Link>

        {/* Desktop Navigation */}

        <div className="desktop-navigation">

          <NavLink className="nav-link" to="/" onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink className="nav-link" to="/about" onClick={closeMenu}>
            About
          </NavLink>

          <NavLink className="nav-link" to="/product" onClick={closeMenu}>
            Products
          </NavLink>

          <NavLink className="nav-link" to="/pricing" onClick={closeMenu}>
            Pricing
          </NavLink>

          <NavLink className="nav-link" to="/support" onClick={closeMenu}>
            Support
          </NavLink>

          <Link
            className="nav-signup-btn"
            to="/signup"
            onClick={closeMenu}
          >
            Sign up →
          </Link>

        </div>

        {/* Single Hamburger */}

        <button
          type="button"
          className="mega-menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="products-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Dropdown */}

        {menuOpen && (
          <div className="mega-menu" id="products-menu">

            {/* Mobile Close Button */}

            <button
              type="button"
              className="mobile-close-btn"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              ×
            </button>

            {/* Mobile Navigation */}

            <div className="mobile-navigation">

              <Link to="/signup" onClick={closeMenu}>
                Signup
              </Link>

              <Link to="/about" onClick={closeMenu}>
                About
              </Link>

              <Link to="/product" onClick={closeMenu}>
                Products
              </Link>

              <Link to="/pricing" onClick={closeMenu}>
                Pricing
              </Link>

              <Link to="/support" onClick={closeMenu}>
                Support
              </Link>

              <Link to="/" onClick={closeMenu}>
                Home
              </Link>

            </div>

            {/* Product Section */}

            <div className="mega-products">

              <a
                href={dashboardURL}
                className="mega-product"
                onClick={closeMenu}
              >
                <img src="/media/kite-logo.svg" alt="" />

                <div>
                  <h6>Kite</h6>
                  <p>Trading platform</p>
                </div>
              </a>

              <Link
                to="/product"
                className="mega-product"
                onClick={closeMenu}
              >
                <img src="/media/console.svg" alt="" />

                <div>
                  <h6>Console</h6>
                  <p>Backoffice</p>
                </div>
              </Link>

              <Link
                to="/product"
                className="mega-product"
                onClick={closeMenu}
              >
                <img src="/media/kite-connect.svg" alt="" />

                <div>
                  <h6>Kite Connect</h6>
                  <p>Trading APIs</p>
                </div>
              </Link>

              <Link
                to="/product"
                className="mega-product"
                onClick={closeMenu}
              >
                <img src="/media/coin.svg" alt="" />

                <div>
                  <h6>Coin</h6>
                  <p>Mutual funds</p>
                </div>
              </Link>

              {/* Education - Mobile Only */}

              <a
                href="https://zerodha.com/varsity/"
                target="_blank"
                rel="noopener noreferrer"
                className="mega-product mobile-education"
                onClick={closeMenu}
              >
                <img src="/media/varsityLogo.png" alt="" />
                <h6>Varsity</h6>
              </a>

              <a
                href="https://tradingqna.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mega-product mobile-education"
                onClick={closeMenu}
              >
                <img src="/media/tqna.png" alt="" />
                <h6>Trading Q&A</h6>
              </a>

            </div>

            {/* Bottom Section */}

            <div className="mega-bottom">

              <div className="mega-column">
                <h6>Utilities</h6>

                <Link to="/pricing" onClick={closeMenu}>
                  Calculators
                </Link>

                <Link to="/pricing" onClick={closeMenu}>
                  Brokerage calculator
                </Link>

                <Link to="/pricing" onClick={closeMenu}>
                  Margin calculator
                </Link>

                <Link to="/pricing" onClick={closeMenu}>
                  SIP calculator
                </Link>
              </div>

              <div className="mega-column">
                <h6>Updates</h6>

                <Link to="/support" onClick={closeMenu}>
                  Z-Connect blog
                </Link>

                <Link to="/support" onClick={closeMenu}>
                  Circulars / Bulletin
                </Link>

                <Link to="/product" onClick={closeMenu}>
                  IPOs
                </Link>

                <a href={dashboardURL} onClick={closeMenu}>
                  Markets
                </a>
              </div>

              {/* Education - Desktop Only */}

              <div className="mega-column desktop-education">

                <h6>Education</h6>

                <div className="education-links">

                  <a
                    href="https://zerodha.com/varsity/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                  >
                    <img src="/media/varsityLogo.png" alt="" />
                    <span>Varsity</span>
                  </a>

                  <a
                    href="https://tradingqna.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                  >
                    <img src="/media/tqna.png" alt="" />
                    <span>Trading Q&A</span>
                  </a>

                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;