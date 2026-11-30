import React, { useId } from "react";
import { fmt, signed, tone } from "../data/format";

/** Tiny trend line. Decorative next to a printed value, so hidden from readers. */
export const Sparkline = ({ points, up, width = 64, height = 24, fill = true }) => {
  const id = useId();
  const min = Math.min(...points);
  const span = Math.max(...points) - min || 1;
  const line = points
    .map((p, i) => `${((i / (points.length - 1)) * width).toFixed(1)},${(height - 2 - ((p - min) / span) * (height - 4)).toFixed(1)}`)
    .join(" ");
  const color = up ? "var(--up)" : "var(--down)";

  return (
    <svg className="spark" width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      {fill && (
        <>
          <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.28" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </linearGradient>
          <polygon points={`0,${height} ${line} ${width},${height}`} fill={`url(#${id})`} />
        </>
      )}
      <polyline points={line} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
};

/** Every stock as a tile; shade strength follows the size of today's move. */
export const Heatmap = ({ stocks, onPick }) => (
  <>
    <div className="heatmap">
      {[...stocks].sort((a, b) => b.percent - a.percent).map((s) => {
        const strength = Math.round(8 + Math.min(Math.abs(s.percent) / 2, 1) * 37);
        return (
          <button
            key={s.name}
            onClick={() => onPick(s.name)}
            title={`${s.name} ₹${fmt(s.price)}`}
            style={{ background: `color-mix(in srgb, ${s.percent >= 0 ? "var(--up)" : "var(--down)"} ${strength}%, var(--card))` }}
          >
            <strong>{s.name}</strong>
            <span>{signed(s.percent)}%</span>
          </button>
        );
      })}
    </div>
    <p className="muted scale-note">Stronger shade = bigger move (full shade at ±2%). Click a tile for its chart.</p>
  </>
);

/** Horizontal bars growing left (loss) or right (gain) from a shared zero line. */
export const DivergingBars = ({ rows, suffix = "" }) => {
  const max = Math.max(...rows.map((r) => Math.abs(r.value)), 0.01);
  return (
    <div className="diverging">
      {rows.map((r) => (
        <div key={r.label} className="diverging-row">
          <span>{r.label}</span>
          <div className="track">
            <i
              className={r.value >= 0 ? "gain" : "fall"}
              style={{ width: `${(Math.abs(r.value) / max) * 50}%` }}
            />
          </div>
          <span className={tone(r.value)}>{signed(r.value)}{suffix}</span>
        </div>
      ))}
    </div>
  );
};

export const Gauge = ({ ratio, label }) => {
  const pct = Math.max(0, Math.min(ratio, 1)) * 100;
  const arc = "M10 60 A50 50 0 0 1 110 60";
  return (
    <svg className="gauge" viewBox="0 0 120 74" role="img" aria-label={`${label}: ${pct.toFixed(1)}%`}>
      <path d={arc} pathLength="100" className="gauge-track" />
      {pct > 0 && <path d={arc} pathLength="100" className="gauge-fill" strokeDasharray={`${pct} 100`} />}
      <text x="60" y="52" className="gauge-value">{pct.toFixed(1)}%</text>
      <text x="60" y="70" className="gauge-label">{label}</text>
    </svg>
  );
};

/** Value of today's book over the recent quotes (assumes quantities unchanged). */
export const bookSeries = (book, quotes) =>
  book.length
    ? quotes[book[0].name].spark.map((_, i) =>
        Number(book.reduce((total, item) => total + item.qty * quotes[item.name].spark[i], 0).toFixed(2))
      )
    : [];
