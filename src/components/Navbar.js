import React, { useState, useEffect } from "react";
import { FaMoon, FaSun, FaFireAlt } from "react-icons/fa";
import "../style.css";

const menu = ["Home", "Services", "Clients", "About", "Knowledge"];

export default function Navbar() {
  const [active, setActive] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("light");
      document.body.classList.remove("dark");
    } else {
      document.body.classList.add("dark");
      document.body.classList.remove("light");
    }
  }, [darkMode]);

  return (
    <nav className="neon-navbar">
      <div className="logo">
        <FaFireAlt className="logo-icon" />
        <span className="logo-text">Leo9</span>
      </div>
      <div className="right-section">
        <ul className={`menu ${menuOpen ? "open" : ""}`}>
          {menu.map((item, idx) => (
            <li
              key={item}
              className={active === idx ? "active" : ""}
              onClick={() => {
                setActive(idx);
                setMenuOpen(false);
              }}
            >
              <span>{item}</span>
              {active === idx && <div className="neon-underline"></div>}
            </li>
          ))}
          <li className="mobile-contact">
            <button className="contact-btn">Contact</button>
          </li>
        </ul>
        <div className="toggle-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? (
            <FaSun className="icon sun" />
          ) : (
            <FaMoon className="icon moon" />
          )}
        </div>
        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
        <button className="contact-btn desktop-contact">Contact</button>
      </div>
    </nav>
  );
}
