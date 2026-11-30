import React, { useEffect, useState } from "react";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";
import { DataProvider, useData } from "./DataContext";
import { GeneralContextProvider } from "./GeneralContext";
import "../data/palette.css";
import "./dashboard.css";

const Shell = () => {
  const { state, offline } = useData();
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  useEffect(() => localStorage.setItem("theme", theme), [theme]);

  return (
    <div className="kite" data-theme={theme}>
      {offline && <div className="banner">Can't reach the server. Retrying…</div>}
      {state ? (
        <GeneralContextProvider>
          <TopBar theme={theme} toggleTheme={() => setTheme(theme === "light" ? "dark" : "light")} />
          <Dashboard theme={theme} />
        </GeneralContextProvider>
      ) : (
        <div className="loading">Loading your dashboard…</div>
      )}
    </div>
  );
};

const Home = () => (
  <DataProvider>
    <Shell />
  </DataProvider>
);

export default Home;
