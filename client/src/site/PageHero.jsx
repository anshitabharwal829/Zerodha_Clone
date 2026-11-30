import React from "react";
import { Link } from "react-router-dom";

function PageHero({ title, subtitle, image }) {
    return (
        <section className="container text-center py-5">
            {image && <img src="/media/images/hero.svg" alt="" className="mb-4" style={{ width: "80%" }} />}
            <h1 className="fs-2">{title}</h1>
            <p className="text-muted">{subtitle}</p>
            <Link to="/dashboard" className="btn btn-primary px-4">Try the dashboard</Link>
        </section>
    );
}

export default PageHero;
