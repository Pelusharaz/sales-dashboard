"use client";
import { useState } from "react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatsRow from "@/components/dashboard/StatsRow";
import ChartCard from "@/components/dashboard/ChartCard";
import MonthlyRevenueChart from "@/components/charts/MonthlyRevenueChart";
import CategoryChart from "@/components/charts/CategoryChart";
import YearComparisonChart from "@/components/charts/YearComparisonChart";
import RegionTable from "@/components/charts/RegionTable";
import ThresholdFilter from "@/components/ui/ThresholdFilter";
import { salesData, getYearData } from "@/lib/salesData";
import { ChartType } from "@/types/sales";

export default function DashboardPage() {
  const [selectedYear, setSelectedYear] = useState(2024);
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [threshold, setThreshold] = useState(0);

  const years = salesData.map((d) => d.year).sort((a, b) => a - b);
  const current = getYearData(selectedYear)!;
  const previous = getYearData(selectedYear - 1);

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <DashboardHeader
          years={years}
          selectedYear={selectedYear}
          chartType={chartType}
          onYearChange={setSelectedYear}
          onChartTypeChange={setChartType}
        />

        {/* KPI Stats */}
        <StatsRow current={current} previous={previous} />

        {/* Threshold filter + monthly chart */}
        <div className="grid grid-cols-1 gap-4 mb-4">
          <ChartCard
            title={`Monthly Revenue & Profit — ${selectedYear}`}
            subtitle="Sourced from Kaggle retail sales dataset"
            actions={
              <ThresholdFilter value={threshold} onChange={setThreshold} />
            }
          >
            <MonthlyRevenueChart
              data={current.monthly}
              chartType={chartType}
              threshold={threshold}
              year={selectedYear}
            />
          </ChartCard>
        </div>

        {/* Category + Region row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          <ChartCard
            title="Revenue by Category"
            subtitle={`${selectedYear} product category breakdown`}
          >
            <CategoryChart data={current.byCategory} chartType={chartType} />
          </ChartCard>

          <ChartCard
            title="Regional Performance"
            subtitle={`${selectedYear} revenue by US region`}
          >
            <RegionTable data={current.byRegion} />
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 grid grid-cols-2 gap-3">
              {current.byRegion.map((r) => (
                <div key={r.region} className="text-xs text-gray-500 dark:text-gray-400">
                  <span className="font-semibold text-gray-700 dark:text-gray-200">{r.region}</span>
                  <span className="ml-1 text-emerald-600">+{r.growth}%</span>
                </div>
              ))}
            </div>
          </ChartCard>
        </div>

        {/* Year-over-year comparison */}
        <div className="grid grid-cols-1 gap-4 mb-4">
          <ChartCard
            title="Year-over-Year Monthly Comparison"
            subtitle="2022 vs 2023 vs 2024 monthly revenue"
          >
            <YearComparisonChart data={salesData} chartType={chartType === "pie" ? "bar" : chartType} />
          </ChartCard>
        </div>

        {/* Footer */}
        <footer className="text-center text-xs text-gray-400 mt-8 pb-4">
          Data inspired by{" "}
          <a
            href="https://www.kaggle.com/datasets/mohammadtalib786/retail-sales-dataset"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-500 hover:underline"
          >
            Kaggle Retail Sales Dataset
          </a>{" "}
          · Built with Next.js 15, TypeScript, Tailwind CSS, Recharts
        </footer>
      </div>
    </main>
  );
}
