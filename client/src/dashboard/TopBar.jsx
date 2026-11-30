import React from "react";

import Menu from "./Menu";
import { useData } from "./DataContext";
import { Sparkline } from "./viz";
import { fmt, signed, tone } from "../data/format";

const TopBar = ({ theme, toggleTheme }) => {
  const { state } = useData();

  return (
    <div className="topbar-container">
      <div className="indices-container">
        {state.indices.map((i) => (
          <div key={i.name} className="index-block">
            <div>
              <span className="index">{i.name}</span>
              <br />
              <span className={tone(i.change)}>{fmt(i.price)}</span>{" "}
              <span className="percent">{signed(i.percent)}%</span>
            </div>
            <Sparkline points={i.spark} up={i.change >= 0} width={64} height={30} />
          </div>
        ))}
      </div>

      <Menu theme={theme} toggleTheme={toggleTheme} />
    </div>
  );
};

export default TopBar;
