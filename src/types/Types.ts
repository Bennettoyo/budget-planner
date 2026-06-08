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
  bank_number: string
  type: string
  initial_value: number
  currency: string
  colour: string
}

export const Currency: Record<string, string> = {
  GBP: "£",
  USD: "$",
  EUR: "€",
}

export interface AuthContextType {
  user: User | null
  loading: boolean
}