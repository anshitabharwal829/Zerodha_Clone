import React, { useState } from "react";

import Modal from "./Modal";
import { useData } from "./DataContext";
import { api } from "../data/api";
import { fmt } from "../data/format";

const BuyActionWindow = ({ uid, mode: initialMode, product: initialProduct = "CNC", qty: initialQty = 1, onClose }) => {
  const { state, quotes, act } = useData();
  const [mode, setMode] = useState(initialMode);
  const [product, setProduct] = useState(initialProduct);
  const [type, setType] = useState("MARKET");
  const [qty, setQty] = useState(String(initialQty));
  const [price, setPrice] = useState(quotes[uid].price.toFixed(2));
  const [busy, setBusy] = useState(false);

  const ltp = quotes[uid].price;
  const unit = type === "MARKET" ? ltp : Number(price) || 0;
  const required = ((Number(qty) || 0) * unit) / (product === "MIS" ? 5 : 1);
  const book = product === "CNC" ? state.holdings : state.positions;
  const held = book.find((item) => item.name === uid)?.qty ?? 0;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    const ok = await act(
      () => api("/orders", "POST", { name: uid, qty: Number(qty), price: Number(price), mode, product, type }),
      (o) =>
        o.status === "COMPLETE"
          ? `${mode} ${o.qty} × ${uid} at ₹${fmt(o.price)}`
          : `Limit order placed for ${uid}`
    );
    setBusy(false);
    if (ok) onClose();
  };

  const toggle = (label, value, current, set) => (
    <button type="button" className={`chip ${current === value ? "on" : ""}`} onClick={() => set(value)}>
      {label}
    </button>
  );

  return (
    <Modal label={`${mode} ${uid}`} onClose={onClose} className={`order ${mode.toLowerCase()}`}>
      <header>
        <h3>{mode === "BUY" ? "Buy" : "Sell"} {uid} <span>NSE · ₹{fmt(ltp)}</span></h3>
        <div className="chips">
          {toggle("Buy", "BUY", mode, setMode)}
          {toggle("Sell", "SELL", mode, setMode)}
        </div>
      </header>
      <form onSubmit={submit}>
        <div className="chips">
          {toggle("Longterm (CNC)", "CNC", product, setProduct)}
          {toggle("Intraday (MIS 5×)", "MIS", product, setProduct)}
        </div>
        <div className="chips">
          {toggle("Market", "MARKET", type, setType)}
          {toggle("Limit", "LIMIT", type, setType)}
        </div>
        <div className="fields">
          <label>
            Qty.
            <input type="number" min="1" step="1" required autoFocus value={qty} onChange={(e) => setQty(e.target.value)} />
          </label>
          <label>
            Price
            <input
              type="number" min="0.05" step="0.01" required disabled={type === "MARKET"}
              value={type === "MARKET" ? ltp.toFixed(2) : price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </label>
        </div>
        <p className="hint">
          {mode === "BUY"
            ? `Required ₹${fmt(required)} · Available ₹${fmt(state.cash)}`
            : `Available to sell: ${held} (${product})`}
        </p>
        <footer>
          <button type="submit" className={`btn-k ${mode === "BUY" ? "blue" : "orange"}`} disabled={busy}>
            {mode === "BUY" ? "Buy" : "Sell"}
          </button>
          <button type="button" className="btn-k ghost" onClick={onClose}>Cancel</button>
        </footer>
      </form>
    </Modal>
  );
};

export default BuyActionWindow;
