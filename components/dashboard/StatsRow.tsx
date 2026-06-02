"use client";
import { DollarSign, Package, TrendingUp, ShoppingCart } from "lucide-react";
import StatCard from "@/components/ui/StatCard";
import { YearSalesData } from "@/types/sales";
import { formatCurrency, formatNumber } from "@/lib/salesData";

interface StatsRowProps {
  current: YearSalesData;
  previous?: YearSalesData;
}

function pct(cur: number, prev?: number) {
  if (!prev) return 0;
  return ((cur - prev) / prev) * 100;
}

export default function StatsRow({ current, previous }: StatsRowProps) {
  const margin = (current.totalProfit / current.totalRevenue) * 100;
  const prevMargin = previous ? (previous.totalProfit / previous.totalRevenue) * 100 : undefined;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <StatCard
        title="Total Revenue"
        value={formatCurrency(current.totalRevenue)}
        change={pct(current.totalRevenue, previous?.totalRevenue)}
        icon={DollarSign}
        color="indigo"
      />
      <StatCard
        title="Units Sold"
        value={formatNumber(current.totalUnits)}
        change={pct(current.totalUnits, previous?.totalUnits)}
        icon={Package}
        color="amber"
      />
      <StatCard
        title="Net Profit"
        value={formatCurrency(current.totalProfit)}
        change={pct(current.totalProfit, previous?.totalProfit)}
        icon={TrendingUp}
        color="emerald"
      />
      <StatCard
        title="Profit Margin"
        value={`${margin.toFixed(1)}%`}
        change={prevMargin !== undefined ? margin - prevMargin : 0}
        icon={ShoppingCart}
        color="rose"
      />
    </div>
  );
}
