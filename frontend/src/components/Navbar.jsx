import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import "../Navbar.css";

const Navbar = ({ loggedIn, onLoginClick }) => {
  const [active, setActive] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: "about", label: "About me" },
    { id: "project", label: "My Project" },
    { id: "skills", label: "My Skill" },
    { id: "contact", label: "Contact Me" },
  ];

const handleClick = (section) => {
  setActive(section);
  setMenuOpen(false);

  if (location.pathname === "/") {
    const el = document.getElementById(section);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    localStorage.setItem("scrollToSection", section);
    navigate("/"); // navigate về Home
  }
};

const handleAdminClick = () => {
  setMenuOpen(false);
  if (loggedIn) navigate("/admin");
  else onLoginClick();
};


  return (
    <nav className="navbar">
      <div className="nav-container">
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleClick(item.id)}
                className={active === item.id ? "active" : ""}
              >
                {item.label}
              </button>
            </li>
          ))}
          <li>
            <button className="admin-btn" onClick={handleAdminClick}>
              Admin
            </button>
          </li>
        </ul>

        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </div>
      </div>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleClick(item.id)}
            className={active === item.id ? "active" : ""}
          >
            {item.label}
          </button>
        ))}
        <button className="admin-btn" onClick={handleAdminClick}>
          Admin
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
