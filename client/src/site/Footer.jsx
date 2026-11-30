import React from "react";
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="bg-light border-top mt-5 py-4">
            <div className="container d-flex flex-wrap justify-content-between gap-3">
                <small className="text-muted">Educational clone. Not affiliated with Zerodha. Prices are simulated and no real money is involved.</small>
                <div className="d-flex gap-3 small">
                    <Link to="/about">About</Link>
                    <Link to="/pricing">Pricing</Link>
                    <Link to="/support">Support</Link>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
