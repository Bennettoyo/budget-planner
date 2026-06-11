import { useState } from "react"
import { type Account, type Transaction } from "@/types/Types"
import { AccountDialog } from "./AccountDialog"
import { AccountEditDialog } from "./AccountEditDialog"
import { PaymentDialog } from "../transactions/TransactionsDialog"
import { TransactionsTable } from "../transactions/TransactionsTable"

function Accounts({
  accounts,
  setAccounts,
  transactions,
  onTransactionAdd,
}: {
  accounts: Account[]
  setAccounts: (accounts: Account[]) => void
  transactions: Transaction[]
  onTransactionAdd: () => void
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

  return (
    <div className="p-3">
      <h1 className="mb-5 font-bold">List of Accounts</h1>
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
      {selectedAccount && (
        <AccountEditDialog
          account={selectedAccount}
          onUpdate={handleUpdateAccount}
          onDelete={handleDeleteAccount}
          onClose={() => setSelectedAccount(null)}
        />
      )}
      {accounts && (
        <PaymentDialog onUpdate={onTransactionAdd} accounts={accounts} />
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
      className="flex cursor-pointer flex-col rounded-full p-3 font-bold text-white transition-opacity hover:opacity-80"
      style={{ backgroundColor: account.colour }}
      onClick={onClick}
    >
      <span className="text-sm">{account.account_name}</span>
      <span className="text-sm">£{balance.toFixed(2)}</span>
    </div>
  )
}

export default Accounts
