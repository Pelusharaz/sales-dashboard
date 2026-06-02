"use client";
import {
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { YearSalesData, ChartType } from "@/types/sales";
import { formatCurrency } from "@/lib/salesData";

interface YearComparisonChartProps {
  data: YearSalesData[];
  chartType: ChartType;
}

export default function YearComparisonChart({ data, chartType }: YearComparisonChartProps) {
  // Merge monthly data for all years into one month-keyed array
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const merged = months.map((month) => {
    const row: Record<string, string | number> = { month };
    data.forEach((yd) => {
      const m = yd.monthly.find((x) => x.month === month);
      row[`${yd.year}`] = m?.revenue ?? 0;
    });
    return row;
  });

  const COLORS: Record<number, string> = { 2022: "#94a3b8", 2023: "#6366f1", 2024: "#f59e0b" };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-3 shadow-lg text-sm">
        <p className="font-semibold text-gray-700 dark:text-gray-200 mb-2">{label}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} style={{ color: p.color }} className="font-medium">
            {p.name}: {formatCurrency(p.value)}
          </p>
        ))}
      </div>
    );
  };

  if (chartType === "line") {
    return (
      <div className="w-full h-72">
        <ResponsiveContainer>
          <LineChart data={merged} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tickFormatter={formatCurrency} tick={{ fontSize: 11 }} width={65} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            {data.map((yd) => (
              <Line key={yd.year} type="monotone" dataKey={`${yd.year}`}
                stroke={COLORS[yd.year]} strokeWidth={2} dot={{ r: 3 }} />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return (
    <div className="w-full h-72">
      <ResponsiveContainer>
        <BarChart data={merged} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tickFormatter={formatCurrency} tick={{ fontSize: 11 }} width={65} />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          {data.map((yd) => (
            <Bar key={yd.year} dataKey={`${yd.year}`}
              fill={COLORS[yd.year]} radius={[3,3,0,0]} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
