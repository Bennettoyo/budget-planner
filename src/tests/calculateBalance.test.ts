import { describe, it, expect } from "vitest"
import type { Transaction } from "@/types/Types"

const calculateBalance = (
  account: { id: number; initial_value: number },
  transactions: Transaction[]
) => {
  return transactions
    .filter(
      (t) => t.account_id === account.id || t.to_account_id === account.id
    )
    .reduce((sum, t) => {
      if (t.type === "income") return sum + t.amount
      if (t.type === "expense") return sum - t.amount
      if (t.type === "transfer" && t.account_id === account.id)
        return sum - t.amount
      if (t.type === "transfer" && t.to_account_id === account.id)
        return sum + t.amount
      return sum
    }, account.initial_value)
}

describe("calculateBalance", () => {
  const account = { id: 1, initial_value: 1000 }

  it("returns initial value when there are no transactions", () => {
    expect(calculateBalance(account, [])).toBe(1000)
  })

  it("adds income to the balance", () => {
    const transactions: Transaction[] = [
      {
        id: 1,
        account_id: 1,
        amount: 500,
        type: "income",
        categories: [],
        created_at: "",
        user_id: "",
      },
    ]
    expect(calculateBalance(account, transactions)).toBe(1500)
  })

  it("subtracts expenses from the balance", () => {
    const transactions: Transaction[] = [
      {
        id: 1,
        account_id: 1,
        amount: 200,
        type: "expense",
        categories: [],
        created_at: "",
        user_id: "",
      },
    ]
    expect(calculateBalance(account, transactions)).toBe(800)
  })

  it("handles transfers out correctly", () => {
    const transactions: Transaction[] = [
      {
        id: 1,
        account_id: 1,
        to_account_id: 2,
        amount: 300,
        type: "transfer",
        categories: [],
        created_at: "",
        user_id: "",
      },
    ]
    expect(calculateBalance(account, transactions)).toBe(700)
  })

  it("handles transfers in correctly", () => {
    const transactions: Transaction[] = [
      {
        id: 1,
        account_id: 2,
        to_account_id: 1,
        amount: 300,
        type: "transfer",
        categories: [],
        created_at: "",
        user_id: "",
      },
    ]
    expect(calculateBalance(account, transactions)).toBe(1300)
  })
})
