# CSV Runner Dashboard

A **Next.js 14 + TypeScript + shadcn/ui** web app that allows users to upload a CSV file containing running data (`date`, `person`, `miles`) and visualizes **overall** and **per-person** metrics with interactive charts.

---

## Features

- **CSV Upload & Parsing** using `PapaParse`
- **Strict Validation**:
  - Headers: `date,person,miles`
  - Date format: `YYYY-MM-DD`
  - Miles: positive number
- **Overall Summary**:
  - Average, Min, Max miles
  - Line chart of total miles per day
- **Per-Person Breakdown**:
  - Tabs for each runner
  - Individual Avg, Min, Max
  - Personal line chart over time
- **Error Handling** with user-friendly messages
- **Responsive & Accessible UI** using **shadcn/ui**
- **TypeScript** with full type safety

---

## Tech Stack

| Technology       | Purpose                     |
|------------------|-----------------------------|
| Next.js 14       | App Router, SSR             |
| TypeScript       | Type safety                 |
| Tailwind CSS     | Styling                     |
| shadcn/ui        | UI components (Card, Tabs)  |
| Recharts         | Line charts                 |
| PapaParse        | CSV parsing                 |
| Lucide Icons     | Upload icon                 |

---

## Project Structure
csv-runner-dashboard/
├── app/
│   ├── page.tsx          # Main dashboard + upload
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Tailwind base
├── components/
│   ├── ui/               # shadcn components
│   ├── UploadForm.tsx    # File upload + parsing
│   ├── Dashboard.tsx     # Layout & sections
│   ├── MetricCard.tsx    # Stat card
│   ├── OverallChart.tsx  # Total miles chart
│   ├── PersonTabs.tsx    # Per-person tabs
│   └── PersonChart.tsx   # Individual chart
├── lib/
│   ├── parseCSV.ts       # CSV parser + validator
│   └── types.ts          # RunEntry type
├── public/
│   └── sample.csv        # Test data
├── components.json       # shadcn config
├── next-env.d.ts         # Next.js types
├── tsconfig.json
├── tailwind.config.ts
└── README.md

## Setup & Run

```bash
1. Clone and install
git clone <your-repo>
cd csv-runner-dashboard
npm install

2. Initialize shadcn/ui (only if missing)
npx shadcn@latest init
npx shadcn@latest add card button tabs

3. Run dev server
npm run dev
Open http://localhost:3000

Sample CSV (public/sample.csv)
csvdate,person,miles
2023-01-01,Alice,5.0
2023-01-02,Alice,6.5
2023-01-01,Bob,4.0
2023-01-03,Bob,7.0
2023-01-04,Alice,5.5