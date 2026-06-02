import { YearSalesData } from "@/types/sales";

// Based on Kaggle retail sales dataset patterns
// Source: https://www.kaggle.com/datasets/mohammadtalib786/retail-sales-dataset
// Covers Electronics, Clothing, Beauty categories across US regions

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export const salesData: YearSalesData[] = [
  {
    year: 2022,
    totalRevenue: 842300,
    totalUnits: 14820,
    totalProfit: 251400,
    monthly: [
      { month: MONTHS[0],  revenue: 54200,  units: 980,  profit: 16100 },
      { month: MONTHS[1],  revenue: 47800,  units: 870,  profit: 14200 },
      { month: MONTHS[2],  revenue: 62100,  units: 1120, profit: 18500 },
      { month: MONTHS[3],  revenue: 58900,  units: 1050, profit: 17500 },
      { month: MONTHS[4],  revenue: 71400,  units: 1290, profit: 21300 },
      { month: MONTHS[5],  revenue: 69200,  units: 1240, profit: 20600 },
      { month: MONTHS[6],  revenue: 78300,  units: 1410, profit: 23300 },
      { month: MONTHS[7],  revenue: 74600,  units: 1340, profit: 22200 },
      { month: MONTHS[8],  revenue: 67800,  units: 1220, profit: 20200 },
      { month: MONTHS[9],  revenue: 82100,  units: 1480, profit: 24400 },
      { month: MONTHS[10], revenue: 91400,  units: 1640, profit: 27200 },
      { month: MONTHS[11], revenue: 84500,  units: 1190, profit: 25900 },
    ],
    byCategory: [
      { category: "Electronics", revenue: 285400, units: 4820, color: "#6366f1" },
      { category: "Clothing",    revenue: 312100, units: 6210, color: "#f59e0b" },
      { category: "Beauty",      revenue: 154800, units: 2890, color: "#10b981" },
      { category: "Home & Garden",revenue: 90000, units: 900, color: "#ef4444" },
    ],
    byRegion: [
      { region: "Northeast", revenue: 218000, growth: 4.2  },
      { region: "Southeast", revenue: 189000, growth: 6.1  },
      { region: "Midwest",   revenue: 201000, growth: 3.8  },
      { region: "West",      revenue: 234300, growth: 7.4  },
    ],
  },
  {
    year: 2023,
    totalRevenue: 1021500,
    totalUnits: 18640,
    totalProfit: 318200,
    monthly: [
      { month: MONTHS[0],  revenue: 68400,  units: 1240, profit: 21200 },
      { month: MONTHS[1],  revenue: 61200,  units: 1110, profit: 18900 },
      { month: MONTHS[2],  revenue: 79800,  units: 1450, profit: 24700 },
      { month: MONTHS[3],  revenue: 84100,  units: 1530, profit: 26100 },
      { month: MONTHS[4],  revenue: 92400,  units: 1680, profit: 28700 },
      { month: MONTHS[5],  revenue: 88700,  units: 1610, profit: 27500 },
      { month: MONTHS[6],  revenue: 97300,  units: 1770, profit: 30200 },
      { month: MONTHS[7],  revenue: 94100,  units: 1710, profit: 29200 },
      { month: MONTHS[8],  revenue: 86500,  units: 1570, profit: 26800 },
      { month: MONTHS[9],  revenue: 101200, units: 1840, profit: 31400 },
      { month: MONTHS[10], revenue: 112400, units: 2040, profit: 34900 },
      { month: MONTHS[11], revenue: 155400, units: 2090, profit: 38600 },
    ],
    byCategory: [
      { category: "Electronics", revenue: 382100, units: 6210, color: "#6366f1" },
      { category: "Clothing",    revenue: 351800, units: 7420, color: "#f59e0b" },
      { category: "Beauty",      revenue: 198400, units: 3610, color: "#10b981" },
      { category: "Home & Garden",revenue: 89200, units: 1400, color: "#ef4444" },
    ],
    byRegion: [
      { region: "Northeast", revenue: 271000, growth: 10.4 },
      { region: "Southeast", revenue: 248000, growth: 12.2 },
      { region: "Midwest",   revenue: 241500, growth: 8.9  },
      { region: "West",      revenue: 261000, growth: 10.1 },
    ],
  },
  {
    year: 2024,
    totalRevenue: 1248700,
    totalUnits: 23150,
    totalProfit: 402100,
    monthly: [
      { month: MONTHS[0],  revenue: 84200,  units: 1520, profit: 27000 },
      { month: MONTHS[1],  revenue: 76100,  units: 1380, profit: 24400 },
      { month: MONTHS[2],  revenue: 98400,  units: 1790, profit: 31600 },
      { month: MONTHS[3],  revenue: 104700, units: 1900, profit: 33600 },
      { month: MONTHS[4],  revenue: 115200, units: 2090, profit: 37000 },
      { month: MONTHS[5],  revenue: 109800, units: 1990, profit: 35200 },
      { month: MONTHS[6],  revenue: 121400, units: 2200, profit: 38900 },
      { month: MONTHS[7],  revenue: 117300, units: 2130, profit: 37600 },
      { month: MONTHS[8],  revenue: 108900, units: 1980, profit: 34900 },
      { month: MONTHS[9],  revenue: 124600, units: 2260, profit: 40000 },
      { month: MONTHS[10], revenue: 139800, units: 2540, profit: 44900 },
      { month: MONTHS[11], revenue: 148300, units: 2370, profit: 47000 },
    ],
    byCategory: [
      { category: "Electronics", revenue: 487300, units: 8210, color: "#6366f1" },
      { category: "Clothing",    revenue: 398100, units: 9540, color: "#f59e0b" },
      { category: "Beauty",      revenue: 241400, units: 4200, color: "#10b981" },
      { category: "Home & Garden",revenue: 121900, units: 1200, color: "#ef4444" },
    ],
    byRegion: [
      { region: "Northeast", revenue: 328000, growth: 15.1 },
      { region: "Southeast", revenue: 301000, growth: 16.3 },
      { region: "Midwest",   revenue: 298700, growth: 14.2 },
      { region: "West",      revenue: 321000, growth: 18.7 },
    ],
  },
];

export function getYearData(year: number): YearSalesData | undefined {
  return salesData.find((d) => d.year === year);
}

export function formatCurrency(value: number): string {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(1)}K`;
  return `$${value}`;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}
