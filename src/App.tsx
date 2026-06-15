import Accounts from "./components/accounts/Accounts"
import "./App.css"
import Budgets from "./components/budgets/Budgets"
import { Navbar } from "./components/ui/navbar"
import Goals from "./components/goals/Goals"
import { useEffect, useState } from "react"
import type { Account, Transaction, Page } from "./types/Types"
import { Login } from "./components/auth/Login"
import { useAuth } from "./context/AuthContext"
import { supabase } from "./lib/supabase"

function App() {
  const [activePage, setActivePage] = useState<Page>("accounts")
  const { user, loading: authLoading } = useAuth()
  const [accounts, setAccounts] = useState<Account[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [refresh, setRefresh] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      const { data: accountsData } = await supabase.from("accounts").select("*")
      const { data: transactionsData } = await supabase
        .from("transactions")
        .select("*")
      if (accountsData) setAccounts(accountsData)
      if (transactionsData) setTransactions(transactionsData)
      setIsLoading(false)
    }
    fetchData()
  }, [refresh, user])

  if (authLoading) return null
  if (!user) return <Login />

  return (
    <>
      <Navbar
        navigationLinks={[
          {
            href: "#accounts",
            label: "Accounts",
            active: activePage === "accounts",
          },
          {
            href: "#budgets",
            label: "Budgets",
            active: activePage === "budgets",
          },
          { href: "#goals", label: "Goals", active: activePage === "goals" },
        ]}
        onNavLinkClick={(label) => setActivePage(label.toLowerCase() as Page)}
      />
      <main>
        {activePage === "accounts" && (
          <Accounts
            accounts={accounts}
            setAccounts={setAccounts}
            transactions={transactions}
            onTransactionAdd={() => setRefresh((prev) => prev + 1)}
            loading={isLoading}
          />
        )}
        {activePage === "budgets" && <Budgets transactions={transactions} />}
        {activePage === "goals" && <Goals />}
      </main>
    </>
  )
}

export default App
