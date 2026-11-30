import React from "react";

function SupportHero({ query, onSearch }) {
    return (
        <section id="supportHero">
            <div className="container py-5">
                <h4>Support Portal</h4>
                <h1 className="fs-3 mt-4">Search for an answer or browse help topics to create a ticket.</h1>
                <input
                    type="search"
                    className="form-control form-control-lg mt-3"
                    placeholder="Eg. funds, IPO, nomination"
                    aria-label="Search help topics"
                    value={query}
                    onChange={(e) => onSearch(e.target.value)}
                />
                <a href="#tickets" className="d-inline-block mt-3 text-white">Track my tickets</a>
            </div>
        </section>
    );
}

export default SupportHero;
