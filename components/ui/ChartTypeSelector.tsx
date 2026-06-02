"use client";
import { BarChart2, LineChart, PieChart } from "lucide-react";
import { ChartType } from "@/types/sales";

interface ChartTypeSelectorProps {
  selected: ChartType;
  onChange: (type: ChartType) => void;
}

const types: { type: ChartType; icon: React.ElementType; label: string }[] = [
  { type: "bar",  icon: BarChart2,  label: "Bar"  },
  { type: "line", icon: LineChart,  label: "Line" },
  { type: "pie",  icon: PieChart,   label: "Pie"  },
];

export default function ChartTypeSelector({ selected, onChange }: ChartTypeSelectorProps) {
  return (
    <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
      {types.map(({ type, icon: Icon, label }) => (
        <button
          key={type}
          onClick={() => onChange(type)}
          title={label}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
            selected === type
              ? "bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm"
              : "text-gray-500 dark:text-gray-400 hover:text-gray-700"
          }`}
        >
          <Icon size={15} />
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </div>
  );
}
