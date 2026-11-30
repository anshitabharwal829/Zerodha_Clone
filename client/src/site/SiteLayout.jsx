import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Navbar from "./Navbar";
import Footer from "./Footer";
import "./site.css";

function SiteLayout() {
    const { pathname } = useLocation();
    useEffect(() => window.scrollTo(0, 0), [pathname]);

    return (
        <div className="site">
            <Navbar />
            <main key={pathname} className="fade-in">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}

export default SiteLayout;
