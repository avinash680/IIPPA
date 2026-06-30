import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Membership", path: "/membership" },
    { name: "Programs", path: "/programs" },
    { name: "Resources", path: "/resources" },
    { name: "News & Events", path: "/news-events" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        {/* Logo */}
        <NavLink to="/" className="logo-container">
          <img
            src="src/assets/media/IIPPS.png"
            alt="IPPA Logo"
            className="logo"
          />

          <div className="logo-text">
            <h2>INTERNATIONAL IP</h2>
            <h2>PRACTITIONERS ASSOCIATION</h2>
            <p>ADVANCING IP PRACTICE. SUPPORTING INNOVATION.</p>
          </div>
        </NavLink>

        {/* Desktop Menu */}
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  isActive ? "active-link" : ""
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <div className="appointment">
          <NavLink to="/membership" className="appointment-btn">
            Become a Member
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Mobile Menu */}
      <ul className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {navLinks.map((link) => (
          <li key={link.name}>
            <NavLink
              to={link.path}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </NavLink>
          </li>
        ))}

        <li>
          <NavLink
            to="/membership"
            className="appointment-btn"
            onClick={() => setMenuOpen(false)}
          >
            Become a Member
          </NavLink>
        </li>
      </ul>
    </>
  );
};

export default Navbar;