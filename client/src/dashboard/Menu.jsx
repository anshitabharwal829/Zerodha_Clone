import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { DarkMode, LightMode } from "@mui/icons-material";

import { useData } from "./DataContext";
import { api } from "../data/api";

const LINKS = [
  ["/dashboard", "Dashboard"], ["/dashboard/orders", "Orders"], ["/dashboard/holdings", "Holdings"],
  ["/dashboard/positions", "Positions"], ["/dashboard/funds", "Funds"], ["/dashboard/apps", "Apps"],
];

const Menu = ({ theme, toggleTheme }) => {
  const { act } = useData();
  const [open, setOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const reset = async () => {
    if (!confirming) return setConfirming(true);
    await act(() => api("/reset", "POST"), "Demo account reset");
    setConfirming(false);
    setOpen(false);
  };

  return (
    <div className="menu-container">
      <img src="/logo.svg" alt="logo" width="32" />
      <nav className="menus">
        {LINKS.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === "/dashboard"} className={({ isActive }) => (isActive ? "menu selected" : "menu")}>
            {label}
          </NavLink>
        ))}
      </nav>
      <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle dark mode" title="Toggle dark mode">
        {theme === "light" ? <DarkMode fontSize="small" /> : <LightMode fontSize="small" />}
      </button>
      <div className="profile">
        <button className="icon-btn profile-btn" onClick={() => { setOpen(!open); setConfirming(false); }} aria-expanded={open}>
          <span className="avatar">ZU</span> DEMO01
        </button>
        {open && (
          <div className="dropdown-k">
            <p>Demo account · virtual money</p>
            <Link to="/">Back to website</Link>
            <Link to="/support">Support</Link>
            <button onClick={reset}>{confirming ? "Click again to erase all data" : "Reset demo account"}</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
