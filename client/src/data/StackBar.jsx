import React from "react";
import "./palette.css";

/** parts: { label, value, color, text } */
function StackBar({ parts, label }) {
  const shown = parts.filter((p) => p.value > 0);
  return (
    <>
      <div className="stack-bar" role="img" aria-label={label}>
        {shown.map((p) => (
          <span key={p.label} style={{ flexGrow: p.value, flexBasis: 0, background: p.color }} title={`${p.label}: ${p.text}`} />
        ))}
      </div>
      <ul className="legend">
        {parts.map((p) => (
          <li key={p.label}><i style={{ background: p.color }} />{p.label} <strong>{p.text}</strong></li>
        ))}
      </ul>
    </>
  );
}

export default StackBar;
