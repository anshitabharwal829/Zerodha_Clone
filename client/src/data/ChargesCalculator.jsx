import React, { useState } from "react";
import { charges } from "./charges";
import { fmt } from "./format";
import "./calculator.css";
import StackBar from "./StackBar";

const LINES = [
  ["turnover", "Turnover"], ["brokerage", "Brokerage"], ["stt", "STT"],
  ["exchange", "Exchange charges"], ["gst", "GST"], ["sebi", "SEBI fees"],
  ["stamp", "Stamp duty"], ["total", "Total charges"], ["net", "Net P&L"],
];

function ChargesCalculator() {
  const [form, setForm] = useState({ buy: 1000, sell: 1100, qty: 100 });
  const [intraday, setIntraday] = useState(true);
  const result = charges({
    buy: Math.max(0, Number(form.buy)),
    sell: Math.max(0, Number(form.sell)),
    qty: Math.max(0, Number(form.qty)),
    intraday,
  });

  return (
    <div className="calculator">
      <div className="calculator-inputs">
        <select value={intraday ? "MIS" : "CNC"} onChange={(e) => setIntraday(e.target.value === "MIS")}>
          <option value="MIS">Intraday</option>
          <option value="CNC">Delivery</option>
        </select>
        {[["buy", "Buy price"], ["sell", "Sell price"], ["qty", "Quantity"]].map(([key, label]) => (
          <label key={key}>
            {label}
            <input type="number" min="0" value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
          </label>
        ))}
      </div>
      <p className="calculator-caption">Where the charges go</p>
      <StackBar
        label="Breakdown of total charges"
        parts={[["brokerage", "Brokerage"], ["stt", "STT"], ["exchange", "Exchange"], ["gst", "GST"], ["stamp", "Stamp"], ["sebi", "SEBI"]]
          .map(([key, label], i) => ({ label, value: result[key], color: `var(--s${i + 1})`, text: `₹${fmt(result[key])}` }))}
      />
      <dl>
        {LINES.map(([key, label]) => (
          <div key={key} className={key === "total" || key === "net" ? "strong" : ""}>
            <dt>{label}</dt>
            <dd className={key === "net" ? (result.net >= 0 ? "profit" : "loss") : ""}>₹{fmt(result[key])}</dd>
          </div>
        ))}
      </dl>
      <small>Estimate for illustration only; actual rates may differ.</small>
    </div>
  );
}

export default ChargesCalculator;
