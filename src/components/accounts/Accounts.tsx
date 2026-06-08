import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { AccountDialog } from "./AccountDialog"
import { Currency, type Account } from "@/types/Types"

function Accounts() {
  const [accounts, setAccounts] = useState<Account[]>([])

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

  return (
    <div className="p-3">
      <h1 className="mb-5 font-bold">List of Accounts</h1>
      <div className="mb-5 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-5">
        {accounts.map((account) => (
          <AccountCard key={account.id} account={account} />
        ))}
      </div>
      <AccountDialog onAdd={handleAddAccount} />
    </div>
  )
}

function AccountCard({ account }: { account: Account }) {
  return (
    <div
      className="flex flex-col rounded-full p-5 font-bold text-white"
      style={{ backgroundColor: account.colour }}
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
