import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiLogOut } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";

import "./Navbar.scss";

export default function Navbar({ navItems }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);
  const handleNav = (href) => {
    navigate(href);
  };

  return (
<nav className="navbar_root">
  <div className="navbar_logo">
    <h2>My Dashboard</h2>
  </div>

  <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
    <span></span>
    <span></span>
    <span></span>
  </div>

  <ul className={`navbar_menu ${menuOpen ? "open" : ""}`}>
    {navItems.map((item) => (
      <li
        key={item.id}
        className={location.pathname === item.href ? "active" : ""}
        onClick={() => {
          handleNav(item.href);
          setMenuOpen(false); // close menu on click
        }}
      >
        <span className="icon">{item.icon}</span>
        <span className="label">{item.label}</span>
      </li>
    ))}

    {/* Mobile logout inside menu */}
    <li className="logout_mobile" onClick={logout}>
      <span className="icon"><FiLogOut /></span>
      <span>Logout</span>
    </li>
  </ul>

  {/* Desktop logout stays */}
  <div className="navbar_actions">
    <button className="logout_btn" onClick={logout}>
      <FiLogOut />
      <span>Logout</span>
    </button>
  </div>
</nav>

  );
}
