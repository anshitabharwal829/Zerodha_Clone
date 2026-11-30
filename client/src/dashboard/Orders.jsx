import React, { useState } from "react";
import { Link } from "react-router-dom";

import SortableTable from "./SortableTable";
import StackBar from "../data/StackBar";
import { useData } from "./DataContext";
import { api } from "../data/api";
import { downloadCsv, fmt } from "../data/format";

const FILTERS = ["ALL", "PENDING", "COMPLETE", "REJECTED", "CANCELLED"];
const time = (d) => new Date(d).toLocaleString("en-IN", { dateStyle: "short", timeStyle: "medium" });

const Orders = () => {
  const { state, act } = useData();
  const [filter, setFilter] = useState("ALL");
  const rows = state.orders.filter((o) => filter === "ALL" || o.status === filter);

  if (!state.orders.length) {
    return (
      <div className="no-orders">
        <p>You haven't placed any orders yet</p>
        <Link to="/dashboard" className="btn-k blue">Get started</Link>
      </div>
    );
  }

  const columns = [
    { key: "createdAt", label: "Time", render: (o) => time(o.createdAt) },
    { key: "mode", label: "Type", className: (o) => (o.mode === "BUY" ? "buy-text" : "sell-text") },
    { key: "name", label: "Instrument" },
    { key: "product", label: "Product", render: (o) => `${o.product} · ${o.type}` },
    { key: "qty", label: "Qty." },
    { key: "price", label: "Price", render: (o) => fmt(o.price) },
    { key: "status", label: "Status", render: (o) => <span className={`badge-k ${o.status}`} title={o.reason}>{o.status}</span> },
    {
      key: "_id",
      label: "",
      render: (o) =>
        o.status === "PENDING" && (
          <button className="btn-k ghost small" onClick={() => act(() => api(`/orders/${o._id}`, "DELETE"), "Order cancelled")}>Cancel</button>
        ),
    },
  ];

  return (
    <>
      <div className="toolbar">
        <h4 className="title">Orders ({rows.length})</h4>
        <div className="chips">
          {FILTERS.map((f) => (
            <button key={f} className={`chip ${filter === f ? "on" : ""}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <button className="btn-k ghost small" onClick={() =>
          downloadCsv("orders.csv", ["Time", "Side", "Instrument", "Product", "Type", "Qty", "Price", "Status", "Reason"],
            rows.map((o) => [o.createdAt, o.mode, o.name, o.product, o.type, o.qty, o.price, o.status, o.reason]))
        }>Download CSV</button>
      </div>
      <div className="cards">
        <section className="card-k">
          <h6>Orders by status</h6>
          <StackBar
            label="Orders by status"
            parts={[["COMPLETE", "#0aac23"], ["PENDING", "#fbb315"], ["REJECTED", "#dc3c3d"], ["CANCELLED", "var(--other)"]].map(([status, color]) => {
              const count = state.orders.filter((o) => o.status === status).length;
              return { label: status.toLowerCase(), value: count, color, text: count };
            })}
          />
        </section>
        <section className="card-k">
          <h6>Executed value: buy vs sell</h6>
          <StackBar
            label="Executed value, buy versus sell"
            parts={[["BUY", "Bought", "var(--s1)"], ["SELL", "Sold", "var(--s2)"]].map(([mode, label, color]) => {
              const total = state.orders.filter((o) => o.mode === mode && o.status === "COMPLETE").reduce((t, o) => t + o.qty * o.price, 0);
              return { label, value: total, color, text: `₹${fmt(total)}` };
            })}
          />
        </section>
      </div>
      <SortableTable columns={columns} rows={rows} rowKey="_id" />
    </>
  );
};

export default Orders;
