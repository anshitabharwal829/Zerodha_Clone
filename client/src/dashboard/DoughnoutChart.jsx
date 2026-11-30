import React from "react";
import { fmt } from "../data/format";

const SLOTS = 7;

/** Largest holdings by money invested (stable between ticks), the rest as "Other". */
function slices(rows) {
  const ranked = [...rows].sort((a, b) => b.invested - a.invested);
  const top = ranked.slice(0, SLOTS).sort((a, b) => a.name.localeCompare(b.name));
  const parts = top.map((r, i) => ({ label: r.name, value: r.current, color: `var(--s${i + 1})` }));
  const rest = ranked.slice(SLOTS);
  if (rest.length) parts.push({ label: `Other (${rest.length})`, value: rest.reduce((t, r) => t + r.current, 0), color: "var(--other)" });
  return parts;
}

export function DoughnutChart({ rows }) {
  const parts = slices(rows);
  const total = parts.reduce((t, p) => t + p.value, 0);
  const gap = parts.length > 1 ? 0.5 : 0;
  let start = 0;

  return (
    <div className="donut">
      <svg viewBox="0 0 120 120" role="img" aria-label="Portfolio allocation">
        {parts.map((p) => {
          const share = (p.value / total) * 100;
          const circle = (
            <circle
              key={p.label} cx="60" cy="60" r="48" pathLength="100" fill="none" stroke={p.color} strokeWidth="18"
              strokeDasharray={`${Math.max(share - gap, 0)} ${100 - Math.max(share - gap, 0)}`}
              strokeDashoffset={-start} transform="rotate(-90 60 60)"
            >
              <title>{`${p.label}: ₹${fmt(p.value)} (${share.toFixed(1)}%)`}</title>
            </circle>
          );
          start += share;
          return circle;
        })}
        <text x="60" y="58" className="donut-total">₹{Math.round(total).toLocaleString("en-IN")}</text>
        <text x="60" y="72" className="donut-caption">holdings</text>
      </svg>
      <ul>
        {parts.map((p) => (
          <li key={p.label}>
            <i style={{ background: p.color }} />
            <span>{p.label}</span>
            <strong>{((p.value / total) * 100).toFixed(1)}%</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
