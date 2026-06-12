import type { User } from "@supabase/supabase-js"

export type Page = "home" | "accounts" | "budgets" | "goals"

// Types
export interface NavbarNavLink {
  href: string
  label: string
  active?: boolean
}

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  logo?: React.ReactNode
  logoHref?: string
  navigationLinks?: NavbarNavLink[]
  signInText?: string
  signInHref?: string
  ctaText?: string
  ctaHref?: string
  onSignInClick?: () => void
  onCtaClick?: () => void
  onNavLinkClick?: (label: string) => void
}

export interface Account {
  id?: number
  account_name: string
  type: string
  initial_value: number
  colour: string
}

export interface Budget {
  id?: number
  name: string
  period: string
  amount: number
  categories: string[]
}

export interface Goal {
  id?: number
  name: string
  target_amount: number
  saved: number
  colour: string
  note: string
}

export interface Transaction {
  id?: number
  account_id: number
  amount: number
  type: string
  categories: string[]
  user_id?: string
  created_at: string
  to_account_id?: number
}

export const CATEGORIES = [
  "Groceries",
  "Eating Out",
  "Shopping",
  "Housing",
  "Transportation",
  "Entertainment",
  "Health & Fitness",
  "Subscriptions",
  "Personal Care",
  "Other",
]

export interface AuthContextType {
  user: User | null
  loading: boolean
  signOut: () => Promise<void>
}

export interface CurrencyInputProps {
  id: string
  name: string
  value: number
  onChange: (value: number) => void
}
