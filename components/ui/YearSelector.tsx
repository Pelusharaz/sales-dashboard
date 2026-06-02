"use client";

interface YearSelectorProps {
  years: number[];
  selected: number;
  onChange: (year: number) => void;
}

export default function YearSelector({ years, selected, onChange }: YearSelectorProps) {
  return (
    <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
      {years.map((year) => (
        <button
          key={year}
          onClick={() => onChange(year)}
          className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
            selected === year
              ? "bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm"
              : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
          }`}
        >
          {year}
        </button>
      ))}
    </div>
  );
}
