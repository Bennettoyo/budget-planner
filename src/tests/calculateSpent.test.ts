import { describe, it, expect } from "vitest"
import type { Transaction, Budget } from "@/types/Types"

const calculateSpent = (budget: Budget, transactions: Transaction[]) => {
  const now = new Date()
  const periodStart = new Date()

  if (budget.period === "week") periodStart.setDate(now.getDate() - 7)
  if (budget.period === "month") periodStart.setDate(1)
  if (budget.period === "year") periodStart.setMonth(0, 1)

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

describe("calculateSpent", () => {
  const budget: Budget = {
    id: 1,
    name: "Groceries",
    amount: 500,
    period: "month",
    categories: ["Groceries"],
  }

  const now = new Date().toISOString()

  it("returns 0 when there are no transactions", () => {
    expect(calculateSpent(budget, [])).toBe(0)
  })

  it("sums expenses matching the budget categories", () => {
    const transactions: Transaction[] = [
      {
        id: 1,
        account_id: 1,
        amount: 50,
        type: "expense",
        categories: ["Groceries"],
        created_at: now,
        user_id: "",
      },
      {
        id: 2,
        account_id: 1,
        amount: 30,
        type: "expense",
        categories: ["Groceries"],
        created_at: now,
        user_id: "",
      },
    ]
    expect(calculateSpent(budget, transactions)).toBe(80)
  })

  it("ignores expenses that don't match the budget categories", () => {
    const transactions: Transaction[] = [
      {
        id: 1,
        account_id: 1,
        amount: 100,
        type: "expense",
        categories: ["Shopping"],
        created_at: now,
        user_id: "",
      },
    ]
    expect(calculateSpent(budget, transactions)).toBe(0)
  })

  it("ignores income transactions", () => {
    const transactions: Transaction[] = [
      {
        id: 1,
        account_id: 1,
        amount: 1000,
        type: "income",
        categories: [],
        created_at: now,
        user_id: "",
      },
    ]
    expect(calculateSpent(budget, transactions)).toBe(0)
  })

  it("ignores transactions outside the period", () => {
    const transactions: Transaction[] = [
      {
        id: 1,
        account_id: 1,
        amount: 50,
        type: "expense",
        categories: ["Groceries"],
        created_at: "2025-01-01T00:00:00.000Z",
        user_id: "",
      },
    ]
    expect(calculateSpent(budget, transactions)).toBe(0)
  })
})
