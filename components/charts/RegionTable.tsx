"use client";
import { TrendingUp, TrendingDown } from "lucide-react";
import { RegionSales } from "@/types/sales";
import { formatCurrency } from "@/lib/salesData";

interface RegionTableProps {
  data: RegionSales[];
}

export default function RegionTable({ data }: RegionTableProps) {
  const sorted = [...data].sort((a, b) => b.revenue - a.revenue);
  const maxRevenue = sorted[0]?.revenue ?? 1;

  return (
    <div className="flex flex-col gap-3">
      {sorted.map((row) => (
        <div key={row.region} className="flex items-center gap-3">
          <div className="w-24 text-sm font-medium text-gray-600 dark:text-gray-300 shrink-0">
            {row.region}
          </div>
          <div className="flex-1 h-2.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 rounded-full transition-all duration-700"
              style={{ width: `${(row.revenue / maxRevenue) * 100}%` }}
            />
          </div>
          <div className="w-20 text-sm font-semibold text-gray-800 dark:text-gray-100 text-right shrink-0">
            {formatCurrency(row.revenue)}
          </div>
          <div className={`flex items-center gap-0.5 text-xs font-semibold w-14 shrink-0 justify-end ${
            row.growth >= 0 ? "text-emerald-600" : "text-rose-500"
          }`}>
            {row.growth >= 0 ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
            {Math.abs(row.growth).toFixed(1)}%
          </div>
        </div>
      ))}
    </div>
  );
}
