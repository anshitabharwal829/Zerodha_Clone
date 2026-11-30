import React, { useState } from "react";

import ChargesCalculator from "../data/ChargesCalculator";
import { useData } from "./DataContext";
import { api } from "../data/api";
import { fmt } from "../data/format";

const Apps = () => {
  const { state, act } = useData();
  const [name, setName] = useState(state.watchlist[0] ?? state.stocks[0].name);
  const [target, setTarget] = useState("");

  const create = async (e) => {
    e.preventDefault();
    const ok = await act(() => api("/alerts", "POST", { name, target: Number(target) }), `Alert set for ${name}`);
    if (ok) setTarget("");
  };

  return (
    <>
      <h4 className="title">Apps</h4>
      <div className="split">
        <section className="card-k">
          <h6>Price alerts</h6>
          <form className="inline-form" onSubmit={create}>
            <select value={name} onChange={(e) => setName(e.target.value)} aria-label="Instrument">
              {state.stocks.map((s) => <option key={s.name}>{s.name}</option>)}
            </select>
            <input type="number" min="0.01" step="0.01" required placeholder="Target price" value={target} onChange={(e) => setTarget(e.target.value)} />
            <button className="btn-k blue">Create</button>
          </form>
          {!state.alerts.length && <p className="muted">No alerts yet.</p>}
          {state.alerts.map((a) => (
            <p className="data" key={a._id}>
              <span>{a.name} {a.direction.toLowerCase()} ₹{fmt(a.target)}</span>
              <span className={`badge-k ${a.triggeredAt ? "COMPLETE" : "PENDING"}`}>{a.triggeredAt ? "TRIGGERED" : "WAITING"}</span>
              <button className="icon-btn" aria-label="Delete alert" onClick={() => act(() => api(`/alerts/${a._id}`, "DELETE"))}>✕</button>
            </p>
          ))}
        </section>
        <section className="card-k wide">
          <h6>Brokerage calculator</h6>
          <ChargesCalculator />
        </section>
      </div>
    </>
  );
};

export default Apps;
