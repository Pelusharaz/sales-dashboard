"use client";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { ChartType, MonthlySales } from "@/types/sales";
import { formatCurrency } from "@/lib/salesData";

interface MonthlyRevenueChartProps {
  data: MonthlySales[];
  chartType: ChartType;
  threshold: number;
  year: number;
}

const COLORS = ["#6366f1","#f59e0b","#10b981","#ef4444","#3b82f6","#8b5cf6",
                 "#f97316","#14b8a6","#ec4899","#0ea5e9","#84cc16","#a855f7"];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-3 shadow-lg text-sm">
      <p className="font-semibold text-gray-700 dark:text-gray-200 mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color }} className="font-medium">
          {p.name}: {p.name === "units" ? p.value.toLocaleString() : formatCurrency(p.value)}
        </p>
      ))}
    </div>
  );
};

export default function MonthlyRevenueChart({ data, chartType, threshold, year }: MonthlyRevenueChartProps) {
  const filtered = data.filter((d) => d.revenue >= threshold);

  if (chartType === "pie") {
    return (
      <div className="w-full h-80">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={filtered}
              dataKey="revenue"
              nameKey="month"
              cx="50%"
              cy="50%"
              outerRadius={110}
              innerRadius={50}
              paddingAngle={2}
              label={({ name, percent }: { name?: string; percent?: number }) => `${name ?? ""} ${((percent ?? 0) * 100).toFixed(0)}%`}
            >
              {filtered.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(v) => formatCurrency(v as number)} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (chartType === "line") {
    return (
      <div className="w-full h-80">
        <ResponsiveContainer>
          <LineChart data={filtered} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tickFormatter={formatCurrency} tick={{ fontSize: 11 }} width={65} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} dot={{ r: 4 }} name="Revenue" />
            <Line type="monotone" dataKey="profit"  stroke="#10b981" strokeWidth={2}   dot={{ r: 3 }} name="Profit"  strokeDasharray="5 3" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return (
    <div className="w-full h-80">
      <ResponsiveContainer>
        <BarChart data={filtered} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tickFormatter={formatCurrency} tick={{ fontSize: 11 }} width={65} />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Bar dataKey="revenue" fill="#6366f1" name="Revenue" radius={[4,4,0,0]} />
          <Bar dataKey="profit"  fill="#10b981" name="Profit"  radius={[4,4,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
