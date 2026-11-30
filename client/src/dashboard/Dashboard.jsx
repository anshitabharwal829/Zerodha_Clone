import React from "react";
import { Route, Routes } from "react-router-dom";
import { Chart as ChartJS } from "chart.js";

import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";

import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";

const Dashboard = ({ theme }) => {
  // Set during render so charts pick the colour up when they (re)mount.
  ChartJS.defaults.color = theme === "dark" ? "#aab1bd" : "#666";

  return (
    <div className="dashboard-container">
      <WatchList key={theme} />
      <main className="content" key={`content-${theme}`}>
        <Routes>
          <Route path="/" element={<Summary />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/holdings" element={<Holdings theme={theme} />} />
          <Route path="/positions" element={<Positions />} />
          <Route path="/funds" element={<Funds />} />
          <Route path="/apps" element={<Apps />} />
        </Routes>
      </main>
    </div>
  );
};

export default Dashboard;
