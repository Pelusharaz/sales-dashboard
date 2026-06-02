export type ChartType = "bar" | "line" | "pie";

export interface MonthlySales {
  month: string;
  revenue: number;
  units: number;
  profit: number;
}

export interface CategorySales {
  category: string;
  revenue: number;
  units: number;
  color: string;
}

export interface RegionSales {
  region: string;
  revenue: number;
  growth: number;
}

export interface YearSalesData {
  year: number;
  totalRevenue: number;
  totalUnits: number;
  totalProfit: number;
  monthly: MonthlySales[];
  byCategory: CategorySales[];
  byRegion: RegionSales[];
}

export interface SalesStore {
  years: YearSalesData[];
  selectedYear: number;
  chartType: ChartType;
  threshold: number;
}
