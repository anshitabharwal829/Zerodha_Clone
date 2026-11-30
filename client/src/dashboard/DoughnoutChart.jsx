import React from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const COLORS = ["#4184f3", "#ff7a45", "#26a269", "#f5c542", "#9b6bdf", "#e5619b", "#2bb7c4", "#8c9aae", "#a8c256", "#d1664a"];

export function DoughnutChart({ labels, values }) {
  const data = {
    labels,
    datasets: [{ data: values, backgroundColor: labels.map((_, i) => COLORS[i % COLORS.length]), borderWidth: 0 }],
  };
  return (
    <div className="doughnut">
      <Doughnut data={data} options={{ animation: false, maintainAspectRatio: false, plugins: { legend: { position: "bottom", labels: { boxWidth: 10 } } } }} />
    </div>
  );
}
