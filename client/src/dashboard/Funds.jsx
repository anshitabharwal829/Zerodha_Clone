import React, { useState } from "react";

import { useData } from "./DataContext";
import { DivergingBars, Gauge } from "./viz";
import { api } from "../data/api";
import { fmt } from "../data/format";

const Funds = () => {
  const { state, act } = useData();
  const [amount, setAmount] = useState("");
  const used = state.positions.reduce((t, p) => t + (p.qty * p.avg) / 5, 0);

  const move = async (type) => {
    const ok = await act(
      () => api("/funds", "POST", { type, amount: Number(amount) }),
      `${type === "ADD" ? "Added" : "Withdrew"} ₹${fmt(Number(amount))}`
    );
    if (ok) setAmount("");
  };

  return (
    <>
      <h4 className="title">Funds</h4>
      <form className="inline-form" onSubmit={(e) => { e.preventDefault(); move("ADD"); }}>
        <input type="number" min="1" step="0.01" placeholder="Amount (₹)" aria-label="Amount" required value={amount} onChange={(e) => setAmount(e.target.value)} />
        {[1000, 10000, 50000].map((v) => (
          <button type="button" key={v} className="chip" onClick={() => setAmount(String(v))}>₹{v.toLocaleString("en-IN")}</button>
        ))}
        <button className="btn-k green">Add funds</button>
        <button type="button" className="btn-k blue" disabled={!(Number(amount) > 0)} onClick={() => move("WITHDRAW")}>Withdraw</button>
      </form>
      <p className="muted">Virtual money only. No real payment is made.</p>

      <div className="split">
        <section className="card-k">
          <h6>Equity</h6>
          <Gauge ratio={state.cash + used > 0 ? used / (state.cash + used) : 0} label="margin used" />
          <p className="data"><span className="muted">Available margin</span> <strong className="profit">{fmt(state.cash)}</strong></p>
          <p className="data"><span className="muted">Used margin</span> <strong>{fmt(used)}</strong></p>
          <p className="data"><span className="muted">Total</span> <strong>{fmt(state.cash + used)}</strong></p>
        </section>
        <section className="card-k wide">
          <h6>Fund transactions</h6>
          {state.ledger.map((l) => (
            <p className="data" key={l._id}>
              <span className="muted">{new Date(l.createdAt).toLocaleString("en-IN")}</span>
              <span>{l.type}</span>
              <span className={l.type === "WITHDRAW" ? "loss" : "profit"}>{l.type === "WITHDRAW" ? "−" : "+"}{fmt(l.amount)}</span>
            </p>
          ))}
        </section>
      </div>

      <section className="card-k chart-block">
        <h6>Recent money in and out (₹)</h6>
        <DivergingBars
          rows={state.ledger.slice(0, 8).map((l, i) => ({
            label: `${i + 1}. ${l.type.toLowerCase()}`,
            value: l.type === "WITHDRAW" ? -l.amount : l.amount,
          }))}
        />
        <p className="muted scale-note">Newest first.</p>
      </section>
    </>
  );
};

export default Funds;
