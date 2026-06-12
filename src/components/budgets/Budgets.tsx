import { useEffect, useState } from "react"
import { BudgetDialog } from "./BudgetDialog"
import { supabase } from "@/lib/supabase"
import type { Budget, Transaction } from "@/types/Types"
import { BudgetEditDialog } from "./BudgetEditDialog"
import { Field, FieldLabel } from "@/components/ui/field"
import { Progress } from "@/components/ui/progress"
import { SpendingChart } from "../transactions/SpendingChart"
import { Skeleton } from "../ui/skeleton"

function Budgets({ transactions }: { transactions: Transaction[] }) {
  const [budgets, setBudgets] = useState<Budget[]>([])
  const [selectedBudget, setSelectedBudget] = useState<Budget | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBudgets = async () => {
      const { data, error } = await supabase.from("budgets").select("*")
      if (error) console.error(error)
      else setBudgets(data)
      setLoading(false)
    }
    fetchBudgets()
  }, [])

  const calculateSpent = (budget: Budget) => {
    const now = new Date()

    const periodStart = new Date()
    if (budget.period === "week") {
      periodStart.setDate(now.getDate() - 7)
    } else if (budget.period === "month") {
      periodStart.setDate(1) // start of current month
    } else if (budget.period === "year") {
      periodStart.setMonth(0, 1) // start of current year
    }

    return transactions
      .filter((t) => {
        const transactionDate = new Date(t.created_at)
        return (
          t.type === "expense" &&
          t.categories.some((c) => budget.categories.includes(c)) &&
          transactionDate >= periodStart
        )
      })
      .reduce((sum, t) => sum + t.amount, 0)
  }

  const handleAddBudget = (newBudget: Budget) => {
    setBudgets([...budgets, newBudget])
  }

  const handleUpdateBudget = (updated: Budget) => {
    setBudgets(budgets.map((a) => (a.id === updated.id ? updated : a)))
    setSelectedBudget(null)
  }

  const handleDeleteBudget = (id: number) => {
    setBudgets(budgets.filter((a) => a.id !== id))
    setSelectedBudget(null)
  }

  const periods = ["week", "month", "year"]

  const groupedBudgets = periods.reduce(
    (acc, period) => {
      acc[period] = budgets.filter((b) => b.period === period)
      return acc
    },
    {} as Record<string, typeof budgets>
  )

  if (loading)
    return (
      <div className="p-3">
        <Skeleton className="mb-5 h-6 w-32" />
        <div className="flex flex-col gap-4">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-12 w-full max-w-sm" />
          ))}
        </div>
      </div>
    )

  return (
    <div className="p-3">
      <h1 className="mb-5 font-bold">Budgets</h1>
      {budgets.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
          <p className="text-lg font-medium">No budgets yet</p>
          <p className="text-sm text-muted-foreground">
            Create a budget to start tracking your spending
          </p>
          <BudgetDialog onAdd={handleAddBudget} />
        </div>
      ) : (
        <>
          <div className="mb-5 flex flex-col gap-10">
            {periods.map(
              (period) =>
                groupedBudgets[period].length > 0 && (
                  <div key={period}>
                    <h2 className="mb-3 font-bold capitalize">{period}ly</h2>
                    <div className="flex flex-col gap-4">
                      {groupedBudgets[period].map((budget) => {
                        const spent = calculateSpent(budget)
                        const percentage = Math.min(
                          Math.round((spent / budget.amount) * 100),
                          100
                        )
                        return (
                          <BudgetCard
                            key={budget.id}
                            budget={budget}
                            spent={spent}
                            percentage={percentage}
                            onClick={() => setSelectedBudget(budget)}
                          />
                        )
                      })}
                    </div>
                  </div>
                )
            )}
          </div>
          <SpendingChart transactions={transactions} />
          <BudgetDialog onAdd={handleAddBudget} />
        </>
      )}
      {selectedBudget && (
        <BudgetEditDialog
          budget={selectedBudget}
          onUpdate={handleUpdateBudget}
          onDelete={handleDeleteBudget}
          onClose={() => setSelectedBudget(null)}
        />
      )}
    </div>
  )
}

function BudgetCard({
  budget,
  spent,
  percentage,
  onClick,
}: {
  budget: Budget
  spent: number
  percentage: number
  onClick: () => void
}) {
  return (
    <div onClick={onClick}>
      <Field className="w-full max-w-sm">
        <FieldLabel htmlFor={`progress-${budget.id}`}>
          <span>{budget.name}</span>
          <span className="ml-auto">
            <span className="mr-5">
              £{spent.toFixed(2)} / £{budget.amount}
            </span>
            {percentage}%
          </span>
        </FieldLabel>
        <Progress value={percentage} id={`progress-${budget.id}`} />
      </Field>
    </div>
  )
}

export default Budgets
