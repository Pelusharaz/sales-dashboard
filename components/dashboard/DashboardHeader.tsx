"use client";
import { BarChart3 } from "lucide-react";
import YearSelector from "@/components/ui/YearSelector";
import ChartTypeSelector from "@/components/ui/ChartTypeSelector";
import { ChartType } from "@/types/sales";

interface DashboardHeaderProps {
  years: number[];
  selectedYear: number;
  chartType: ChartType;
  onYearChange: (y: number) => void;
  onChartTypeChange: (t: ChartType) => void;
}

export default function DashboardHeader({
  years, selectedYear, chartType, onYearChange, onChartTypeChange,
}: DashboardHeaderProps) {
  return (
    <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-indigo-600 rounded-xl">
          <BarChart3 size={22} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white leading-tight">Sales Dashboard</h1>
          <p className="text-xs text-gray-400 dark:text-gray-500">Retail data · 2022 – 2024</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <YearSelector years={years} selected={selectedYear} onChange={onYearChange} />
        <ChartTypeSelector selected={chartType} onChange={onChartTypeChange} />
      </div>
    </header>
  );
}
