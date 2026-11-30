import React, { useEffect, useState } from "react";
import { api } from "../data/api";
import { fmt, signed } from "../data/format";

/** Scrolling strip of simulated quotes. Renders nothing if the API is down. */
function Ticker() {
    const [stocks, setStocks] = useState([]);

    useEffect(() => {
        const load = () => api("/state").then((s) => setStocks(s.stocks)).catch(() => {});
        load();
        const timer = setInterval(load, 5000);
        return () => clearInterval(timer);
    }, []);

    if (!stocks.length) return null;

    return (
        <div className="ticker" aria-label="Simulated stock prices">
            <div className="ticker-track">
                {[0, 1].map((copy) =>
                    stocks.map((s) => (
                        <span key={`${copy}-${s.name}`} aria-hidden={copy === 1}>
                            <strong>{s.name}</strong> {fmt(s.price)}{" "}
                            <em className={s.change >= 0 ? "profit" : "loss"}>
                                {s.change >= 0 ? "▲" : "▼"} {signed(s.percent)}%
                            </em>
                        </span>
                    ))
                )}
            </div>
        </div>
    );
}

export default Ticker;
