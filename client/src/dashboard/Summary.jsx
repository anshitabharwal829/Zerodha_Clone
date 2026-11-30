import React, { useContext } from "react";

import { DoughnutChart } from "./DoughnoutChart";
import { LineChart } from "./LineChart";
import GeneralContext from "./GeneralContext";
import { useData } from "./DataContext";
import { bookSeries, DivergingBars, Gauge, Heatmap, Sparkline } from "./viz";
import StackBar from "../data/StackBar";
import { fmt, signed, tone, value } from "../data/format";

const Tile = ({ title, main, mainClass, note, noteClass, children }) => (
  <section className="card-k tile">
    <h6>{title}</h6>
    <h3 className={mainClass}>{main}</h3>
    <p className={noteClass || "muted"}>{note}</p>
    {children}
  </section>
);

const Summary = () => {
  const { state, quotes } = useData();
  const { openStockWindow } = useContext(GeneralContext);
  const h = value(state.holdings, quotes);
  const p = value(state.positions, quotes);
  const used = p.invested / 5;
  const net = state.cash + used + p.pnl + h.current;
  const trend = bookSeries(state.holdings, quotes);
  const movers = [...state.stocks].sort((a, b) => b.percent - a.percent);
  const extremes = [...movers.slice(0, 5), ...movers.slice(-5)].map((s) => ({ label: s.name, value: s.percent }));

  return (
    <>
      <h4 className="title">Hi, Demo User!</h4>
      <div className="cards">
        <Tile title="Account value" main={`₹${fmt(net)}`} note={`Today's holdings P&L ${signed(h.dayPnl)}`}>
          <StackBar
            label="Where the account value sits"
            parts={[
              { label: "Holdings", value: h.current, color: "var(--s1)", text: `${((h.current / net) * 100 || 0).toFixed(0)}%` },
              { label: "Cash", value: state.cash, color: "var(--s2)", text: `${((state.cash / net) * 100 || 0).toFixed(0)}%` },
              { label: "Intraday", value: used + p.pnl, color: "var(--s3)", text: `${(((used + p.pnl) / net) * 100 || 0).toFixed(0)}%` },
            ]}
          />
        </Tile>
        <Tile title="Equity" main={`₹${fmt(state.cash)}`} note="Margin available">
          <Gauge ratio={state.cash + used > 0 ? used / (state.cash + used) : 0} label="margin used" />
        </Tile>
        <Tile title={`Holdings (${h.rows.length})`} main={`${signed(h.pnl)} (${signed(h.percent)}%)`} mainClass={tone(h.pnl)} note={`Value ${fmt(h.current)} · Invested ${fmt(h.invested)}`}>
          {trend.length > 0 && <Sparkline points={trend} up={trend.at(-1) >= trend[0]} width={240} height={56} />}
        </Tile>
      </div>

      <div className="split">
        <section className="card-k wide">
          <h6>Holdings value · last 90 seconds</h6>
          {trend.length ? <LineChart points={trend} up={trend.at(-1) >= trend[0]} /> : <p className="muted">No holdings yet.</p>}
        </section>
        <section className="card-k">
          <h6>Portfolio allocation</h6>
          {h.rows.length ? <DoughnutChart rows={h.rows} /> : <p className="muted">No holdings yet.</p>}
        </section>
      </div>

      <div className="split">
        <section className="card-k wide">
          <h6>Market heatmap · today</h6>
          <Heatmap stocks={state.stocks} onPick={openStockWindow} />
        </section>
        <section className="card-k">
          <h6>Top movers</h6>
          <DivergingBars rows={extremes} suffix="%" />
        </section>
      </div>
    </>
  );
};

export default Summary;
