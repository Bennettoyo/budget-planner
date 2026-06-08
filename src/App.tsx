import Accounts from "./components/accounts/Accounts"
import "./App.css"
import Budgets from "./components/budgets/Budgets"
import { Navbar } from "./components/ui/navbar"
import Goals from "./components/goals/Goals"
import { useState } from "react"
import type { Page } from "./types/Types"
import { Login } from "./components/auth/Login"
import { useAuth } from "./context/AuthContext"

function App() {
  const [activePage, setActivePage] = useState<Page>("accounts")
  const { user } = useAuth()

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
        {activePage === "accounts" && <Accounts />}
        {activePage === "budgets" && <Budgets />}
        {activePage === "goals" && <Goals />}
      </main>
    </>
  )
}

export default App
