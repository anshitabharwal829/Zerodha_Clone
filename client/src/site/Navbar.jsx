import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const LINKS = [["/signup", "Signup"], ["/about", "About"], ["/product", "Product"], ["/pricing", "Pricing"], ["/support", "Support"]];

function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top shadow-sm">
            <div className="container">
                <Link className="navbar-brand d-flex align-items-center gap-2" to="/" onClick={() => setOpen(false)}>
                    <img src="/logo.svg" alt="" width="28" /> Zerodha <small className="text-muted">clone</small>
                </Link>
                <button className="navbar-toggler" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className={`collapse navbar-collapse ${open ? "show" : ""}`}>
                    <ul className="navbar-nav ms-auto gap-lg-3 align-items-lg-center">
                        {LINKS.map(([to, label]) => (
                            <li className="nav-item" key={to}>
                                <NavLink className="nav-link" to={to} onClick={() => setOpen(false)}>{label}</NavLink>
                            </li>
                        ))}
                        <li className="nav-item">
                            <Link className="btn btn-primary btn-sm" to="/dashboard">Open dashboard</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
