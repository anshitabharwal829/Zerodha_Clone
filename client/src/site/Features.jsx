import React from "react";

const FEATURES = [
    ["fa-chart-line", "Live charts", "Prices that move every two seconds, with a chart for each stock.", "#257de0"],
    ["fa-bolt", "Instant orders", "Market and limit orders, delivery or intraday.", "#f47230"],
    ["fa-chart-pie", "Portfolio insights", "Allocation, heatmap and profit and loss at a glance.", "#00b894"],
    ["fa-bell", "Price alerts", "Get notified when a stock reaches your price.", "#6a4ce2"],
];

function Features() {
    return (
        <div className="container my-5">
            <div className="row g-4">
                {FEATURES.map(([icon, title, text, color]) => (
                    <div className="col-md-6 col-lg-3" key={title}>
                        <div className="card h-100 p-4 text-center lift border-0 shadow-sm">
                            <span className="feature-icon mx-auto mb-3" style={{ color, background: `${color}1a` }}>
                                <i className={`fa-solid ${icon}`}></i>
                            </span>
                            <h3 className="fs-5">{title}</h3>
                            <p className="text-muted small mb-0">{text}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Features;
