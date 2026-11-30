import React, { useContext } from "react";

import SortableTable from "./SortableTable";
import { DivergingBars, Sparkline } from "./viz";
import GeneralContext from "./GeneralContext";
import { useData } from "./DataContext";
import { fmt, signed, tone, value } from "../data/format";

const Positions = () => {
  const { state, quotes } = useData();
  const { openOrderWindow } = useContext(GeneralContext);
  const p = value(state.positions, quotes);

  const columns = [
    { key: "product", label: "Product" },
    { key: "name", label: "Instrument" },
    { key: "qty", label: "Qty." },
    { key: "avg", label: "Avg.", render: (r) => fmt(r.avg) },
    { key: "ltp", label: "LTP", render: (r) => fmt(r.ltp) },
    { key: "pnl", label: "P&L", render: (r) => signed(r.pnl), className: (r) => tone(r.pnl) },
    { key: "day", label: "Chg.", render: (r) => `${signed(r.day)}%`, className: (r) => tone(r.day) },
    { key: "trend", label: "Trend", render: (r) => <Sparkline points={quotes[r.name].spark} up={r.day >= 0} /> },
    {
      key: "_id",
      label: "",
      render: (r) => (
        <button className="btn-k orange small" onClick={() => openOrderWindow(r.name, "SELL", { product: "MIS", qty: r.qty })}>Exit</button>
      ),
    },
  ];

  return (
    <>
      <div className="toolbar">
        <h4 className="title">Positions ({p.rows.length})</h4>
        {p.rows.length > 0 && <span>Total P&L <strong className={tone(p.pnl)}>{signed(p.pnl)}</strong></span>}
      </div>
      {p.rows.length ? (
        <>
          <SortableTable columns={columns} rows={p.rows} rowKey="name" />
          <section className="card-k chart-block">
            <h6>P&L by position (₹)</h6>
            <DivergingBars rows={p.rows.map((r) => ({ label: r.name, value: r.pnl }))} />
          </section>
        </>
      ) : (
        <div className="no-orders"><p>No open intraday positions. Buy with “Intraday (MIS)” to open one.</p></div>
      )}
    </>
  );
};

export default Positions;
