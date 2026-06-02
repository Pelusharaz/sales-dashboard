# 📊 Sales Dashboard 2022–2024

A production-grade sales analytics dashboard built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Recharts**. The data is modelled after the [Kaggle Retail Sales Dataset](https://www.kaggle.com/datasets/mohammadtalib786/retail-sales-dataset) covering Electronics, Clothing, Beauty, and Home & Garden categories across US regions.

---

## ✨ Features

| Feature | Description |
|---|---|
| **3 Years of Data** | Monthly sales for 2022, 2023, and 2024 |
| **KPI Cards** | Revenue, Units Sold, Net Profit, Profit Margin with YoY % |
| **Multiple Chart Types** | Switch between Bar, Line, and Pie charts with a single click |
| **Custom Threshold Filter** | Filter out months below a user-defined revenue threshold |
| **Category Breakdown** | Revenue split by product category with colour-coded charts |
| **Regional Performance** | Revenue by US region with progress bars and growth rates |
| **Year-over-Year Comparison** | Overlay all three years on a single chart |
| **Atomic Design** | Components split into atoms → molecules → organisms |
| **Dark Mode** | Full `prefers-color-scheme` dark mode support |

---

## 🗂 Project Structure (Atomic Design)

```
app/
├── dashboard/
│   └── page.tsx          ← Dashboard page (template)
├── layout.tsx
├── page.tsx              ← Redirects to /dashboard
└── globals.css

components/
├── ui/                   ← Atoms
│   ├── StatCard.tsx
│   ├── YearSelector.tsx
│   ├── ChartTypeSelector.tsx
│   └── ThresholdFilter.tsx
├── charts/               ← Molecules
│   ├── MonthlyRevenueChart.tsx
│   ├── CategoryChart.tsx
│   ├── YearComparisonChart.tsx
│   └── RegionTable.tsx
└── dashboard/            ← Organisms
    ├── DashboardHeader.tsx
    ├── StatsRow.tsx
    └── ChartCard.tsx

lib/
└── salesData.ts          ← Mock data + helper functions

types/
└── sales.ts              ← TypeScript interfaces
```

---

## 🚀 Setup & Running Locally

### Prerequisites
- **Node.js** ≥ 18.17
- **npm** ≥ 9 (or yarn / pnpm)

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/sales-dashboard.git
cd sales-dashboard

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll be redirected to `/dashboard`.

### Build for Production

```bash
npm run build
npm start
```

---

## 🛠 Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| Next.js | 15 | React framework (App Router) |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 4 | Utility-first styling |
| Recharts | 2 | Chart components |
| Lucide React | latest | Icons |

---

## 📦 Data Source

Mock data is modelled after the [Kaggle Retail Sales Dataset](https://www.kaggle.com/datasets/mohammadtalib786/retail-sales-dataset) with realistic monthly fluctuations, seasonal peaks (Nov/Dec), and year-over-year growth patterns across four product categories and four US regions.

### To Connect a Real API

Replace `lib/salesData.ts` with an async fetch in a Next.js Route Handler:

```ts
// app/api/sales/route.ts
export async function GET() {
  const data = await fetch("https://your-api.com/sales");
  return Response.json(await data.json());
}
```

Then in the dashboard page, use `fetch("/api/sales")` inside a `useEffect` or React Server Component.

---

## 🔮 Enhancements Roadmap

- [ ] Real API integration (REST / GraphQL)
- [ ] Export to CSV / PDF
- [ ] Drill-down by product SKU
- [ ] Date range picker
- [ ] Animated transitions between chart types

---

## 📄 License

MIT
