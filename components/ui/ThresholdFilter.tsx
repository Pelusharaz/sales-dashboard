"use client";
import { Filter } from "lucide-react";

interface ThresholdFilterProps {
  value: number;
  onChange: (val: number) => void;
  label?: string;
}

export default function ThresholdFilter({ value, onChange, label = "Min Revenue Threshold ($)" }: ThresholdFilterProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
        <Filter size={12} />
        {label}
      </label>
      <div className="flex items-center gap-2">
        <input
          type="number"
          min={0}
          step={1000}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-36 px-3 py-1.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <span className="text-xs text-gray-400">Hides months below this value</span>
      </div>
    </div>
  );
}
