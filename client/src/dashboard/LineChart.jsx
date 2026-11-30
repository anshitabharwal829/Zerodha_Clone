import React from "react";
import { Chart as ChartJS, CategoryScale, Filler, LinearScale, LineElement, PointElement, Tooltip } from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, Filler, LinearScale, LineElement, PointElement, Tooltip);

const OPTIONS = {
  responsive: true,
  maintainAspectRatio: false,
  animation: false,
  interaction: { intersect: false, mode: "index" },
  plugins: { legend: { display: false } },
  scales: { x: { display: false }, y: { grid: { color: "rgba(128,128,128,0.15)" } } },
};

/* Colours match --up / --down in dashboard.css. */
export function LineChart({ points, up }) {
  const color = up ? "#26a269" : "#e5484d";
  const data = {
    labels: points.map((_, i) => `${(points.length - 1 - i) * 2}s ago`),
    datasets: [{ label: "Price", data: points, borderColor: color, backgroundColor: `${color}22`, fill: true, pointRadius: 0, borderWidth: 2, tension: 0.2 }],
  };
  return (
    <div className="line-chart">
      <Line options={OPTIONS} data={data} />
    </div>
  );
}
