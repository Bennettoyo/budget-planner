import { Pie, PieChart, Cell, Tooltip } from "recharts"
import { ChartContainer } from "@/components/ui/chart"
import type { Transaction } from "@/types/Types"
import { CATEGORIES } from "@/types/Types"
import { Button } from "@/components/ui/button"
import { useMemo, useState } from "react"

const COLOURS = [
  "#f87171",
  "#fb923c",
  "#fbbf24",
  "#a3e635",
  "#34d399",
  "#22d3ee",
  "#818cf8",
  "#e879f9",
  "#f472b6",
  "#94a3b8",
]

type Period = "week" | "month" | "year" | "all"

const filterByPeriod = (transactions: Transaction[], period: Period) => {
  if (period === "all") return transactions
  const now = new Date()
  const start = new Date()
  if (period === "week") start.setDate(now.getDate() - 7)
  if (period === "month") start.setDate(1)
  if (period === "year") start.setMonth(0, 1)
  return transactions.filter((t) => new Date(t.created_at) >= start)
}

const periods: { label: string; value: Period }[] = [
  { label: "This Week", value: "week" },
  { label: "This Month", value: "month" },
  { label: "This Year", value: "year" },
  { label: "All Time", value: "all" },
]

export function SpendingChart({
  transactions,
}: {
  transactions: Transaction[]
}) {
  const [period, setPeriod] = useState<Period>("month")

  const filteredTransactions = useMemo(
    () => filterByPeriod(transactions, period),
    [transactions, period]
  )

  const data = CATEGORIES.map((category, i) => ({
    name: category,
    value: filteredTransactions
      .filter((t) => t.type === "expense" && t.categories.includes(category))
      .reduce((sum, t) => sum + t.amount, 0),
    colour: COLOURS[i],
  })).filter((d) => d.value > 0)

  const totalExpenses = data.reduce((sum, d) => sum + d.value, 0)

  return (
    <div className="mt-16 mb-16">
      <h2 className="mb-1 font-bold">Spending by Category</h2>
      <p className="mb-4 text-sm text-muted-foreground">
        Total expenses: £{totalExpenses.toFixed(2)}
      </p>
      <div className="mb-4 flex gap-2">
        {periods.map((p) => (
          <Button
            key={p.value}
            size="sm"
            variant={period === p.value ? "default" : "outline"}
            onClick={() => setPeriod(p.value)}
          >
            {p.label}
          </Button>
        ))}
      </div>
      {data.length === 0 ? (
        <p className="text-sm text-muted-foreground">No spending data yet.</p>
      ) : (
        <div className="flex flex-col items-start gap-8 md:flex-row md:items-start">
          <ChartContainer config={{}} className="h-64 w-64">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
              >
                {data.map((entry, index) => (
                  <Cell key={index} fill={entry.colour} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `£${Number(value).toFixed(2)}`} />
            </PieChart>
          </ChartContainer>
          <div className="flex flex-col gap-2">
            {data.map((entry) => (
              <div key={entry.name} className="flex items-center gap-2 text-sm">
                <div
                  className="h-3 w-3 shrink-0 rounded-full"
                  style={{ backgroundColor: entry.colour }}
                />
                <span className="text-muted-foreground">{entry.name}</span>
                <span className="ml-auto pl-4 font-medium">
                  £{entry.value.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
