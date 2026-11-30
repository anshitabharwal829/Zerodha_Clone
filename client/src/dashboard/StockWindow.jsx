import React, { useContext, useEffect, useState } from "react";

import Modal from "./Modal";
import GeneralContext from "./GeneralContext";
import { LineChart } from "./LineChart";
import { useData } from "./DataContext";
import { api } from "../data/api";
import { fmt, signed, tone } from "../data/format";

const StockWindow = ({ uid, onClose }) => {
  const { state, quotes, act } = useData();
  const { openOrderWindow } = useContext(GeneralContext);
  const [points, setPoints] = useState([]);
  const [target, setTarget] = useState("");
  const q = quotes[uid];

  // Refetch whenever a new state poll arrives.
  useEffect(() => {
    let live = true;
    api(`/history/${encodeURIComponent(uid)}`).then((p) => live && setPoints(p)).catch(() => {});
    return () => {
      live = false;
    };
  }, [uid, state]);

  const addAlert = async (e) => {
    e.preventDefault();
    const ok = await act(
      () => api("/alerts", "POST", { name: uid, target: Number(target) }),
      `Alert set for ${uid}`
    );
    if (ok) setTarget("");
  };

  return (
    <Modal label={`${uid} chart`} onClose={onClose} className="stock">
      <header className="plain">
        <h3>{uid} <span>₹{fmt(q.price)}</span> <small className={tone(q.change)}>{signed(q.change)} ({signed(q.percent)}%)</small></h3>
        <button className="icon-btn" onClick={onClose} aria-label="Close">✕</button>
      </header>
      <div className="body">
        <LineChart points={points} up={q.change >= 0} />
        {points.length > 0 && (
          <p className="hint">Last 3 min · High ₹{fmt(Math.max(...points))} · Low ₹{fmt(Math.min(...points))} · Prev. close ₹{fmt(q.close)} · Simulated data</p>
        )}
        <form className="inline-form" onSubmit={addAlert}>
          <input type="number" min="0.01" step="0.01" required placeholder="Alert me at price…" value={target} onChange={(e) => setTarget(e.target.value)} />
          <button className="btn-k ghost">Set alert</button>
        </form>
        <footer>
          <button className="btn-k blue" onClick={() => openOrderWindow(uid, "BUY")}>Buy</button>
          <button className="btn-k orange" onClick={() => openOrderWindow(uid, "SELL")}>Sell</button>
        </footer>
      </div>
    </Modal>
  );
};

export default StockWindow;
