import React, { useContext } from "react";

import { VerticalGraph } from "./VerticalGraph";
import { DivergingBars, Sparkline } from "./viz";
import SortableTable from "./SortableTable";
import GeneralContext from "./GeneralContext";
import { useData } from "./DataContext";
import { downloadCsv, fmt, signed, tone, value } from "../data/format";

const Holdings = ({ theme }) => {
  const { state, quotes } = useData();
  const { openOrderWindow, openStockWindow } = useContext(GeneralContext);
  const h = value(state.holdings, quotes);

  const columns = [
    { key: "name", label: "Instrument", render: (r) => <button className="link-btn" onClick={() => openStockWindow(r.name)}>{r.name}</button> },
    { key: "qty", label: "Qty." },
    { key: "avg", label: "Avg. cost", render: (r) => fmt(r.avg) },
    { key: "ltp", label: "LTP", render: (r) => fmt(r.ltp) },
    { key: "current", label: "Cur. val", render: (r) => fmt(r.current) },
    { key: "pnl", label: "P&L", render: (r) => signed(r.pnl), className: (r) => tone(r.pnl) },
    { key: "net", label: "Net chg.", render: (r) => `${signed(r.net)}%`, className: (r) => tone(r.net) },
    { key: "day", label: "Day chg.", render: (r) => `${signed(r.day)}%`, className: (r) => tone(r.day) },
    { key: "trend", label: "Trend", render: (r) => <Sparkline points={quotes[r.name].spark} up={r.day >= 0} /> },
    {
      key: "_id",
      label: "",
      render: (r) => (
        <span className="row-actions">
          <button className="btn-k blue small" onClick={() => openOrderWindow(r.name, "BUY")}>Add</button>
          <button className="btn-k orange small" onClick={() => openOrderWindow(r.name, "SELL", { qty: r.qty })}>Exit</button>
        </span>
      ),
    },
  ];

  // Chart.js draws on canvas, so it needs the hex values of --s1 / --s2.
  const [first, second] = theme === "dark" ? ["#338ced", "#e76624"] : ["#257de0", "#f47230"];
  const series = (label, key, color) => ({ label, data: h.rows.map((r) => Number(r[key].toFixed(2))), backgroundColor: color, borderRadius: 4 });
  const bars = {
    labels: h.rows.map((r) => r.name),
    datasets: [series("Invested", "invested", first), series("Current value", "current", second)],
  };

  return (
    <>
      <div className="toolbar">
        <h4 className="title">Holdings ({h.rows.length})</h4>
        <button className="btn-k ghost small" disabled={!h.rows.length} onClick={() =>
          downloadCsv("holdings.csv", ["Instrument", "Qty", "Avg", "LTP", "Value", "P&L"],
            h.rows.map((r) => [r.name, r.qty, r.avg.toFixed(2), r.ltp, r.current.toFixed(2), r.pnl.toFixed(2)]))
        }>Download CSV</button>
      </div>

      <div className="cards">
        <div className="card-k"><h3>{fmt(h.invested)}</h3><p className="muted">Total investment</p></div>
        <div className="card-k"><h3>{fmt(h.current)}</h3><p className="muted">Current value</p></div>
        <div className="card-k"><h3 className={tone(h.pnl)}>{signed(h.pnl)} ({signed(h.percent)}%)</h3><p className="muted">P&L</p></div>
      </div>

      <SortableTable columns={columns} rows={h.rows} rowKey="name" />
      {h.rows.length > 0 && (
        <div className="split">
          <section className="card-k wide">
            <h6>Invested vs current value (₹)</h6>
            <VerticalGraph data={bars} />
          </section>
          <section className="card-k">
            <h6>P&L by holding (₹)</h6>
            <DivergingBars rows={[...h.rows].sort((a, b) => b.pnl - a.pnl).map((r) => ({ label: r.name, value: r.pnl }))} />
          </section>
        </div>
      )}
    </>
  );
};

export default Holdings;
