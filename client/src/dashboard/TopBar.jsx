import React from "react";

import Menu from "./Menu";
import { useData } from "./DataContext";
import { fmt, signed, tone } from "../data/format";

const TopBar = ({ theme, toggleTheme }) => {
  const { state } = useData();

  return (
    <div className="topbar-container">
      <div className="indices-container">
        {state.indices.map((i) => (
          <div key={i.name}>
            <span className="index">{i.name}</span>{" "}
            <span className={tone(i.change)}>{fmt(i.price)}</span>{" "}
            <span className="percent">{signed(i.percent)}%</span>
          </div>
        ))}
      </div>

      <Menu theme={theme} toggleTheme={toggleTheme} />
    </div>
  );
};

export default TopBar;
