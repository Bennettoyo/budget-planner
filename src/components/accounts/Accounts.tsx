import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { AccountDialog } from "./AccountDialog"
import { type Account, type Transaction } from "@/types/Types"
import { AccountEditDialog } from "./AccountEditDialog"
import { PaymentDialog } from "./TransactionsDialog"

function Accounts() {
  const [accounts, setAccounts] = useState<Account[]>([])
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [refresh, setRefresh] = useState(0)

  useEffect(() => {
    const fetchData = async () => {
      const { data: accountsData, error: accountsError } = await supabase
        .from("accounts")
        .select("*")
      if (accountsError) console.error(accountsError)
      else setAccounts(accountsData)

      const { data: transactionsData, error: transactionsError } =
        await supabase.from("transactions").select("*")
      if (transactionsError) console.error(transactionsError)
      else setTransactions(transactionsData)
    }

    fetchData()
  }, [refresh])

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

  const handleAddTransaction = () => {
    setRefresh((prev) => prev + 1)
  }

  return (
    <div className="p-3">
      <h1 className="mb-5 font-bold">List of Accounts</h1>
      <div className="mb-5 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-5">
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
      {selectedAccount && (
        <AccountEditDialog
          account={selectedAccount}
          onUpdate={handleUpdateAccount}
          onDelete={handleDeleteAccount}
          onClose={() => setSelectedAccount(null)}
        />
      )}
      {accounts && (
        <PaymentDialog onUpdate={handleAddTransaction} accounts={accounts} />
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
      className="flex cursor-pointer flex-col rounded-full p-5 font-bold text-white transition-opacity hover:opacity-80"
      style={{ backgroundColor: account.colour }}
      onClick={onClick}
    >
      <span>{account.account_name}</span>
      <span>£{balance.toFixed(2)}</span>
    </div>
  )
}

export default Accounts
