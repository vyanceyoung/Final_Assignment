import { NavLink } from "react-router-dom";
import { useContext, useState } from "react";
import { ThemeContext, Theme } from "../context/ThemeContext";

export default function Navbar() {
  const context = useContext(ThemeContext);
  const [open, setOpen] = useState(false);

  if (!context) throw new Error("Navbar must be used within ThemeProvider");

  const { theme, setTheme } = context;
  const themes: { key: Theme; icon: string }[] = [
    { key: "DARK", icon: "🌙" },
    { key: "LIGHT", icon: "🌞" },
    { key: "OCEAN", icon: "🌊" },
    { key: "FOREST", icon: "🌲" },
  ];

  const current = themes.find((t) => t.key === theme);
  const changeTheme = (t: Theme) => {
    setTheme(t);
    setOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-center">
        <NavLink to="/" className="nav-link">Home</NavLink>
        <NavLink to="/about" className="nav-link">About</NavLink>
        <NavLink to="/contact" className="nav-link">Contact</NavLink>
      </div>

      {/* THEME DROPDOWN */}
      <div className="theme-dropdown">
        <button
          className="theme-main-btn"
          onClick={() => setOpen(!open)}
        >
          <span key={theme} className="theme-icon">
            {current?.icon}
          </span>
        </button>

        <div className={`theme-menu ${open ? "show" : ""}`}>
          {themes.map((t) => (
            <button
              key={t.key}
              className={`theme-item ${theme === t.key ? "active" : ""}`}
              onClick={() => changeTheme(t.key)}
            >
              <span className="theme-icon-small">{t.icon}</span>
              {t.key}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}