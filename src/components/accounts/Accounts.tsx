import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { AccountDialog } from "./AccountDialog"
import { Currency, type Account } from "@/types/Types"
import { AccountEditDialog } from "./AccountEditDialog"

function Accounts() {
  const [accounts, setAccounts] = useState<Account[]>([])
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null)

  useEffect(() => {
    const fetchAccounts = async () => {
      const { data, error } = await supabase.from("accounts").select("*")
      if (error) console.error(error)
      else setAccounts(data)
    }

    fetchAccounts()
  }, [])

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
      <div className="mb-5 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-5">
        {accounts.map((account) => (
          <AccountCard
            key={account.id}
            account={account}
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
    </div>
  )
}

function AccountCard({
  account,
  onClick,
}: {
  account: Account
  onClick: () => void
}) {
  return (
    <div
      className="flex cursor-pointer flex-col rounded-full p-5 font-bold text-white transition-opacity hover:opacity-80"
      style={{ backgroundColor: account.colour }}
      onClick={onClick}
    >
      <span>{account.account_name}</span>
      <span>
        {Currency[account.currency.toUpperCase()]}
        {account.initial_value}
      </span>
    </div>
  )
}

export default Accounts
