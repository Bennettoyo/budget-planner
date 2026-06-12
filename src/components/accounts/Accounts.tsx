import { useState } from "react"
import { type Account, type Transaction } from "@/types/Types"
import { AccountDialog } from "./AccountDialog"
import { AccountEditDialog } from "./AccountEditDialog"
import { PaymentDialog } from "../transactions/TransactionsDialog"
import { TransactionsTable } from "../transactions/TransactionsTable"
import { Skeleton } from "../ui/skeleton"

function Accounts({
  accounts,
  setAccounts,
  transactions,
  onTransactionAdd,
  loading,
}: {
  accounts: Account[]
  setAccounts: (accounts: Account[]) => void
  transactions: Transaction[]
  onTransactionAdd: () => void
  loading: boolean
}) {
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null)

  const calculateBalance = (account: Account) => {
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

  const handleAddAccount = (newAccount: Account) => {
    setAccounts([...accounts, newAccount])
  }

  const handleUpdateAccount = (updated: Account) => {
    setAccounts(accounts.map((a) => (a.id === updated.id ? updated : a)))
    setSelectedAccount(null)
  }

  const handleDeleteAccount = (id: number) => {
    setAccounts(accounts.filter((a) => a.id !== id))
    setSelectedAccount(null)
  }

  if (loading)
    return (
      <div className="p-3">
        <Skeleton className="mb-5 h-6 w-32" />
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-20 rounded-full" />
          ))}
        </div>
        <Skeleton className="h-64 w-full" />
      </div>
    )

  return (
    <div className="p-3">
      <h1 className="mb-5 font-bold">List of Accounts</h1>
      {accounts.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
          <p className="text-lg font-medium">No accounts yet</p>
          <p className="text-sm text-muted-foreground">
            Add an account to start tracking your finances
          </p>
          <AccountDialog onAdd={handleAddAccount} />
        </div>
      ) : (
        <>
          <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
            {accounts.map((account) => (
              <AccountCard
                key={account.id}
                account={account}
                balance={calculateBalance(account)}
                onClick={() => setSelectedAccount(account)}
              />
            ))}
            <AccountDialog onAdd={handleAddAccount} />
          </div>
          <TransactionsTable accounts={accounts} transactions={transactions} />
          {accounts && (
            <PaymentDialog onUpdate={onTransactionAdd} accounts={accounts} />
          )}
        </>
      )}
      {selectedAccount && (
        <AccountEditDialog
          account={selectedAccount}
          onUpdate={handleUpdateAccount}
          onDelete={handleDeleteAccount}
          onClose={() => setSelectedAccount(null)}
        />
      )}
    </div>
  )
}

function AccountCard({
  account,
  balance,
  onClick,
}: {
  account: Account
  balance: number
  onClick: () => void
}) {
  return (
    <div
      className="flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-full p-3 font-bold text-white transition-opacity hover:opacity-80"
      style={{ backgroundColor: account.colour }}
      onClick={onClick}
    >
      <span className="truncate text-sm">{account.account_name}</span>
      <span className="text-sm">
        {balance < 0 ? "-£" : "£"}
        {Math.abs(balance).toFixed(2)}
      </span>
    </div>
  )
}

export default Accounts
