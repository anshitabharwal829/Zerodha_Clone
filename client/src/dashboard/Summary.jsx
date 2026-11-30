import React from "react";

import { DoughnutChart } from "./DoughnoutChart";
import { useData } from "./DataContext";
import { fmt, signed, tone, value } from "../data/format";

const Card = ({ title, main, mainLabel, mainClass, rows }) => (
  <section className="card-k">
    <h6>{title}</h6>
    <h3 className={mainClass}>{main}</h3>
    <p className="muted">{mainLabel}</p>
    {rows.map(([label, v, cls]) => (
      <p className="data" key={label}><span className="muted">{label}</span> <span className={cls}>{v}</span></p>
    ))}
  </section>
);

const Summary = () => {
  const { state, quotes } = useData();
  const h = value(state.holdings, quotes);
  const p = value(state.positions, quotes);
  const used = p.invested / 5;
  const net = state.cash + used + p.pnl + h.current;
  const movers = [...state.stocks].sort((a, b) => b.percent - a.percent);

  return (
    <>
      <h4 className="title">Hi, Demo User!</h4>
      <div className="cards">
        <Card title="Account value" main={`₹${fmt(net)}`} mainLabel="Cash + margins + holdings"
          rows={[["Today's holdings P&L", signed(h.dayPnl), tone(h.dayPnl)]]} />
        <Card title="Equity" main={`₹${fmt(state.cash)}`} mainLabel="Margin available"
          rows={[["Margins used", fmt(used)], ["Positions P&L", signed(p.pnl), tone(p.pnl)]]} />
        <Card title={`Holdings (${h.rows.length})`} main={`${signed(h.pnl)} (${signed(h.percent)}%)`} mainClass={tone(h.pnl)} mainLabel="P&L"
          rows={[["Current value", fmt(h.current)], ["Investment", fmt(h.invested)]]} />
      </div>

      <div className="split">
        <section className="card-k">
          <h6>Portfolio allocation</h6>
          {h.rows.length ? (
            <DoughnutChart labels={h.rows.map((r) => r.name)} values={h.rows.map((r) => Number(r.current.toFixed(2)))} />
          ) : (
            <p className="muted">No holdings yet.</p>
          )}
        </section>
        {[["Top gainers", movers.slice(0, 5)], ["Top losers", movers.slice(-5).reverse()]].map(([title, list]) => (
          <section className="card-k" key={title}>
            <h6>{title}</h6>
            {list.map((s) => (
              <p className="data" key={s.name}><span>{s.name}</span> <span className={tone(s.percent)}>{signed(s.percent)}%</span></p>
            ))}
          </section>
        ))}
      </div>
    </>
  );
};

export default Summary;
