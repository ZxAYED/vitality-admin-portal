"use client";

import type { ApexOptions } from "apexcharts";
import type { AdminRevenuePoint } from "@/data/admin-dashboard-data";
import dynamic from "next/dynamic";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

interface AdminRevenueCardProps {
  points: AdminRevenuePoint[];
}

export function AdminRevenueCard({ points }: AdminRevenueCardProps) {
  const options: ApexOptions = {
    chart: {
      type: "bar",
      toolbar: { show: false },
      sparkline: { enabled: false },
    },
    plotOptions: {
      bar: {
        borderRadius: 20,
        borderRadiusApplication: "end",
        columnWidth: "72%",
      },
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: points.map((point) => point.week),
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: {
          colors: "#73777C",
          fontSize: "12px",
          fontFamily: "var(--font-inter)",
        },
      },
    },
    yaxis: {
      min: 0,
      max: 10000,
      tickAmount: 5,
      labels: {
        formatter: (value) => `$ ${(value / 1000).toFixed(0)}k`,
        style: {
          colors: "#8A94A6",
          fontSize: "12px",
          fontFamily: "var(--font-inter)",
        },
      },
    },
    grid: {
      show: false,
    },
    colors: ["#3D6CF5"],
    tooltip: {
      y: {
        formatter: (value) => `Revenue: $${Math.round(value)}`,
      },
    },
    legend: { show: false },
  };

  return (
    <article className="rounded-[20px]  bg-white p-4">
      <h2 className="text-[16px] font-medium text-[#1A1C1D]">
        Subscription Revenue (30 Days)
      </h2>
      <div className="relative mt-4 h-[282px]">
        <ReactApexChart
          options={options}
          series={[
            { name: "Revenue", data: points.map((point) => point.amount) },
          ]}
          type="bar"
          width="100%"
          height="100%"
        />
        <div className="pointer-events-none absolute left-[38%] top-[49%] z-10">
          <div className="relative rounded-lg bg-white px-2 py-2 shadow-[0px_4px_12px_rgba(0,0,0,0.18)]">
            <p className="text-sm text-[#1A1C1D]">Week 2</p>
            <p className="mt-1 text-xs text-[#19C30D]">Revenue: $6900</p>
            <div className="absolute -left-1.5 top-4 size-3 rotate-45 bg-white" />
          </div>
        </div>
      </div>
    </article>
  );
}
