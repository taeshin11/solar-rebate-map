"use client";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function PaybackChart({
  systemCost,
  federalCredit,
  stateCredit,
  netCost,
}: {
  systemCost: number;
  federalCredit: number;
  stateCredit: number;
  netCost: number;
}) {
  const data = {
    labels: ["Federal ITC", "State Credit", "Your Net Cost"],
    datasets: [
      {
        data: [
          Math.round(federalCredit),
          Math.round(stateCredit),
          Math.round(netCost),
        ],
        backgroundColor: ["#16a34a", "#2563eb", "#ca8a04"],
        borderColor: ["#fff", "#fff", "#fff"],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          font: { size: 12 },
        },
      },
      tooltip: {
        callbacks: {
          label: (context: { label: string; parsed: number }) => {
            const pct = ((context.parsed / systemCost) * 100).toFixed(1);
            return `${context.label}: $${context.parsed.toLocaleString()} (${pct}%)`;
          },
        },
      },
    },
  };

  return (
    <div className="max-w-xs mx-auto">
      <Pie data={data} options={options} />
    </div>
  );
}
