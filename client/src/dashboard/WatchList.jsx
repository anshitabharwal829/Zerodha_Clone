import React, { useState, useContext } from "react";
import { Tooltip, Grow } from "@mui/material";
import { BarChartOutlined, DeleteOutline, KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";

import GeneralContext from "./GeneralContext";
import { useData } from "./DataContext";
import { Sparkline } from "./viz";
import { api } from "../data/api";
import { fmt, signed, tone } from "../data/format";

const SORTS = {
  added: null,
  name: (a, b) => a.name.localeCompare(b.name),
  change: (a, b) => b.percent - a.percent,
};

const WatchList = () => {
  const { state, quotes, act } = useData();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("added");

  const term = query.trim().toUpperCase();
  const mine = state.watchlist.map((n) => quotes[n]).filter((s) => s.name.includes(term));
  if (SORTS[sort]) mine.sort(SORTS[sort]);
  const others = term
    ? state.stocks.filter((s) => s.name.includes(term) && !state.watchlist.includes(s.name))
    : [];

  const add = async (name) => {
    const ok = await act(() => api(`/watchlist/${encodeURIComponent(name)}`, "PUT"), `${name} added`);
    if (ok) setQuery("");
  };

  return (
    <aside className="watchlist-container">
      <div className="search-container">
        <input type="search" className="search" placeholder="Search eg: infy, tcs, sbin" aria-label="Search stocks" value={query} onChange={(e) => setQuery(e.target.value)} />
        <span className="counts">{state.watchlist.length} / 50</span>
      </div>
      <div className="watch-tools">
        <label>
          Sort{" "}
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="added">Default</option>
            <option value="name">A–Z</option>
            <option value="change">% change</option>
          </select>
        </label>
        <span>Keys on a row: B buy · S sell · A chart</span>
      </div>

      <ul className="list">
        {mine.map((stock) => <WatchListItem stock={stock} key={stock.name} />)}
        {others.map((stock) => (
          <li key={stock.name} className="item suggestion">
            <span>{stock.name}</span>
            <button className="btn-k ghost small" onClick={() => add(stock.name)}>+ Add</button>
          </li>
        ))}
        {!mine.length && !others.length && <li className="empty">No matching stocks</li>}
      </ul>
    </aside>
  );
};

export default WatchList;

const WatchListItem = ({ stock }) => {
  const { act } = useData();
  const { openOrderWindow, openStockWindow } = useContext(GeneralContext);
  const down = stock.change < 0;

  const actions = {
    b: () => openOrderWindow(stock.name, "BUY"),
    s: () => openOrderWindow(stock.name, "SELL"),
    a: () => openStockWindow(stock.name),
  };
  const onKeyDown = (e) => {
    const run = !e.ctrlKey && !e.metaKey && !e.altKey && actions[e.key.toLowerCase()];
    if (run) {
      e.preventDefault();
      run();
    }
  };
  const remove = () =>
    act(() => api(`/watchlist/${encodeURIComponent(stock.name)}`, "DELETE"), `${stock.name} removed`);

  const button = (title, className, onClick, content) => (
    <Tooltip title={title} placement="top" arrow TransitionComponent={Grow}>
      <button className={className} onClick={onClick} aria-label={`${title} ${stock.name}`}>{content}</button>
    </Tooltip>
  );

  return (
    <li tabIndex={0} onKeyDown={onKeyDown} onMouseEnter={(e) => e.currentTarget.focus({ preventScroll: true })}>
      <div className="item">
        <span className={`symbol ${tone(stock.change)}`}>{stock.name}</span>
        <Sparkline points={stock.spark} up={!down} width={56} height={22} />
        <div className="itemInfo">
          <span className="percent">{signed(stock.percent)}%</span>
          {down ? <KeyboardArrowDown className="loss" /> : <KeyboardArrowUp className="profit" />}
          <span className={`price ${tone(stock.change)}`}>{fmt(stock.price)}</span>
        </div>
      </div>
      <span className="actions">
        {button("Buy (B)", "buy", actions.b, "Buy")}
        {button("Sell (S)", "sell", actions.s, "Sell")}
        {button("Chart & alerts (A)", "action", actions.a, <BarChartOutlined fontSize="small" />)}
        {button("Remove", "action", remove, <DeleteOutline fontSize="small" />)}
      </span>
    </li>
  );
};
