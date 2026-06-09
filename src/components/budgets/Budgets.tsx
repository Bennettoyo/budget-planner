import { useEffect, useState } from "react"
import { BudgetDialog } from "./BudgetDialog"
import { supabase } from "@/lib/supabase"
import type { Budget } from "@/types/Types"
import { BudgetEditDialog } from "./BudgetEditDialog"
import { Field, FieldLabel } from "@/components/ui/field"
import { Progress } from "@/components/ui/progress"

function Budgets() {
  const [budgets, setBudgets] = useState<Budget[]>([])
  const [selectedBudget, setSelectedBudget] = useState<Budget | null>(null)

  useEffect(() => {
    const fetchBudgets = async () => {
      const { data, error } = await supabase.from("budgets").select("*")
      if (error) console.error(error)
      else setBudgets(data)
    }

    fetchBudgets()
  }, [])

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

  return (
    <div className="p-3">
      <h1 className="mb-5 font-bold">Budgets</h1>
      <div className="mb-5 flex flex-col gap-10">
        {periods.map(
          (period) =>
            groupedBudgets[period].length > 0 && (
              <div key={period}>
                <h2 className="mb-3 font-bold capitalize">{period}ly</h2>
                <div className="flex flex-col gap-4">
                  {groupedBudgets[period].map((budget) => (
                    <BudgetCard
                      key={budget.id}
                      budget={budget}
                      onClick={() => setSelectedBudget(budget)}
                    />
                  ))}
                </div>
              </div>
            )
        )}
      </div>
      <BudgetDialog onAdd={handleAddBudget} />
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
  onClick,
}: {
  budget: Budget
  onClick: () => void
}) {
  return (
    <div onClick={onClick}>
      <Field className="w-full max-w-sm">
        <FieldLabel htmlFor="progress-upload">
          <span> {budget.name}</span>
          <span className="ml-auto">
            <span className="mr-5">£{budget.amount}</span> 66%
          </span>
        </FieldLabel>
        <Progress value={66} id="progress-upload" />
      </Field>
    </div>
  )
}

export default Budgets
