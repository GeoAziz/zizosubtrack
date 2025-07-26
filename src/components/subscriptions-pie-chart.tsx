"use client"

import { Pie, PieChart } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent
} from "@/components/ui/chart"

const chartData = [
  { category: "Entertainment", amount: 2750, fill: "var(--color-entertainment)" },
  { category: "Tools", amount: 2000, fill: "var(--color-tools)" },
  { category: "Learning", amount: 1280, fill: "var(--color-learning)" },
  { category: "Utilities", amount: 800, fill: "var(--color-utilities)" },
  { category: "Other", amount: 500, fill: "var(--color-other)" },
]

const chartConfig = {
  amount: {
    label: "Amount (Ksh)",
  },
  entertainment: {
    label: "Entertainment",
    color: "hsl(var(--chart-1))",
  },
  tools: {
    label: "Tools",
    color: "hsl(var(--chart-2))",
  },
  learning: {
    label: "Learning",
    color: "hsl(var(--chart-3))",
  },
  utilities: {
    label: "Utilities",
    color: "hsl(var(--chart-4))",
  },
  other: {
    label: "Other",
    color: "hsl(var(--chart-5))",
  },
}

export default function SubscriptionsPieChart() {
  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square h-[250px]"
    >
      <PieChart>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          data={chartData}
          dataKey="amount"
          nameKey="category"
          innerRadius={60}
          strokeWidth={5}
          activeIndex={0}
        />
        <ChartLegend content={<ChartLegendContent nameKey="category" />} className="-mt-4 flex-wrap" />
      </PieChart>
    </ChartContainer>
  )
}
