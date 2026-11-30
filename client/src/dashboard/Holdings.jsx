import React, { useContext } from "react";

import { VerticalGraph } from "./VerticalGraph";
import SortableTable from "./SortableTable";
import GeneralContext from "./GeneralContext";
import { useData } from "./DataContext";
import { downloadCsv, fmt, signed, tone, value } from "../data/format";

const Holdings = () => {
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

  const bars = {
    labels: h.rows.map((r) => r.name),
    datasets: [{ label: "P&L", data: h.rows.map((r) => Number(r.pnl.toFixed(2))), backgroundColor: h.rows.map((r) => (r.pnl >= 0 ? "#26a269" : "#e5484d")) }],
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
      {h.rows.length > 0 && <VerticalGraph data={bars} />}
    </>
  );
};

export default Holdings;
