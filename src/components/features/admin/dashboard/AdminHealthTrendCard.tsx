"use client";

import type { ApexOptions } from "apexcharts";
import type { AdminTrendPoint } from "@/data/admin-dashboard-data";
import dynamic from "next/dynamic";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

interface AdminHealthTrendCardProps {
  points: AdminTrendPoint[];
}

export function AdminHealthTrendCard({ points }: AdminHealthTrendCardProps) {
  const options: ApexOptions = {
    chart: {
      type: "area",
      toolbar: { show: false },
      zoom: { enabled: false },
      sparkline: { enabled: false },
    },
    dataLabels: { enabled: false },
    stroke: {
      curve: "smooth",
      width: 2,
      colors: ["#5A7BF4"],
    },
    fill: {
      type: "gradient",
      gradient: {
        opacityFrom: 0.85,
        opacityTo: 0.02,
        stops: [0, 100],
        colorStops: [
          [
            { offset: 0, color: "#5A7BF4", opacity: 0.8 },
            { offset: 100, color: "#5A7BF4", opacity: 0.03 },
          ],
        ],
      },
    },
    xaxis: {
      categories: points.map((point) => point.day),
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: {
          colors: "#8A94A6",
          fontSize: "12px",
          fontFamily: "var(--font-inter)",
        },
      },
    },
    yaxis: {
      min: 0,
      max: 100,
      tickAmount: 4,
      labels: {
        formatter: (value) => `${Math.round(value)}`,
        style: {
          colors: "#8A94A6",
          fontSize: "12px",
          fontFamily: "var(--font-inter)",
        },
      },
    },
    grid: {
      show: false,
      xaxis: { lines: { show: false } },
    },
    colors: ["#5A7BF4"],
    tooltip: { enabled: false },
    legend: { show: false },
  };

  return (
    <article className="rounded-[20px]  bg-white p-4">
      <h2 className="text-[16px] font-medium text-[#1A1C1D]">
        Health Score Trend (7 Days)
      </h2>
      <div className="mt-4 h-[282px]">
        <ReactApexChart
          options={options}
          series={[
            { name: "Health score", data: points.map((point) => point.score) },
          ]}
          type="area"
          width="100%"
          height="100%"
        />
      </div>
    </article>
  );
}
