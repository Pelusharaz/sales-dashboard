"use client";
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid,
} from "recharts";
import { CategorySales, ChartType } from "@/types/sales";
import { formatCurrency } from "@/lib/salesData";

interface CategoryChartProps {
  data: CategorySales[];
  chartType: ChartType;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-3 shadow-lg text-sm">
      <p className="font-semibold text-gray-700 dark:text-gray-200 mb-1">{label || payload[0]?.name}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.fill || p.color }} className="font-medium">
          Revenue: {formatCurrency(p.value)}
        </p>
      ))}
    </div>
  );
};

export default function CategoryChart({ data, chartType }: CategoryChartProps) {
  if (chartType === "pie") {
    return (
      <div className="w-full h-72">
        <ResponsiveContainer>
          <PieChart>
            <Pie data={data} dataKey="revenue" nameKey="category" cx="50%" cy="50%"
              outerRadius={100} innerRadius={40} paddingAngle={3}
              label={({ name, percent }: { name?: string; percent?: number }) => `${name ?? ""} ${((percent ?? 0) * 100).toFixed(0)}%`}
            >
              {data.map((entry, i) => <Cell key={i} fill={entry.color} />)}
            </Pie>
            <Tooltip formatter={(v) => formatCurrency(v as number)} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return (
    <div className="w-full h-72">
      <ResponsiveContainer>
        <BarChart data={data} layout={chartType === "line" ? "horizontal" : "horizontal"} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="category" tick={{ fontSize: 11 }} />
          <YAxis tickFormatter={formatCurrency} tick={{ fontSize: 11 }} width={65} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="revenue" name="Revenue" radius={[4,4,0,0]}>
            {data.map((entry, i) => <Cell key={i} fill={entry.color} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
