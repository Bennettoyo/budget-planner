import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select"
import { useState } from "react"
import { CATEGORIES, type Account, type Transaction } from "@/types/Types"
import { supabase } from "@/lib/supabase"
import { CalculatorInput } from "../shared/CalculatorInput"

export function PaymentDialog({
  onUpdate,
  accounts,
}: {
  onUpdate: (transaction: Transaction) => void
  accounts: Account[]
}) {
  const [formData, setFormData] = useState({
    account_id: "",
    amount: 0,
    type: "",
    categories: [] as string[],
    to_account_id: "",
  })

  const [error, setError] = useState("")
  const [open, setOpen] = useState(false)

  const handleSubmit = async () => {
    if (!formData.account_id || !formData.type || !formData.amount) {
      setError("Please fill in all details.")
      return
    }

    setError("")

    const {
      data: { user },
    } = await supabase.auth.getUser()

    const { data, error } = await supabase
      .from("transactions")
      .insert({
        account_id: Number(formData.account_id),
        amount: formData.amount,
        type: formData.type,
        categories: formData.categories,
        user_id: user?.id,
        ...(formData.type === "transfer" && {
          to_account_id: Number(formData.to_account_id),
        }),
      })
      .select()
      .single()

    if (error) console.error(error)
    else {
      onUpdate(data)
      setOpen(false)
    }
  }

  const clearDialog = () => {
    setFormData({
      account_id: "",
      amount: 0,
      type: "",
      categories: [] as string[],
      to_account_id: "",
    })
    setError("")
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        setOpen(isOpen)
        if (isOpen) clearDialog()
      }}
    >
      <DialogTrigger asChild>
        <Button>Make a Transaction</Button>
      </DialogTrigger>
      <DialogContent
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="max-h-[90vh] w-full max-w-[95vw] overflow-y-auto sm:max-w-sm"
      >
        <DialogHeader>
          <DialogTitle>Transaction</DialogTitle>
          <DialogDescription>
            Add an income or expense to an account, or make a transfer
          </DialogDescription>
        </DialogHeader>
        <FieldGroup>
          <Field>
            <Label htmlFor="account">Account</Label>
            <Select
              value={formData.account_id}
              onValueChange={(val) =>
                setFormData({ ...formData, account_id: val })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Account" />
              </SelectTrigger>
              <SelectContent>
                {accounts.map((account) => (
                  <SelectItem key={account.id} value={String(account.id)}>
                    {account.account_name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <Label htmlFor="type">Type</Label>
            <Select
              value={formData.type}
              onValueChange={(val) => setFormData({ ...formData, type: val })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
                <SelectItem value="transfer">Transfer</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          {formData.type === "transfer" && (
            <Field>
              <Label>To Account</Label>
              <Select
                value={formData.to_account_id}
                onValueChange={(val) =>
                  setFormData({ ...formData, to_account_id: val })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select destination account" />
                </SelectTrigger>
                <SelectContent>
                  {accounts
                    .filter((a) => String(a.id) !== formData.account_id)
                    .map((account) => (
                      <SelectItem key={account.id} value={String(account.id)}>
                        {account.account_name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </Field>
          )}
          {formData.type === "expense" && (
            <Field>
              <Label>Categories</Label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setFormData({
                        ...formData,
                        categories: formData.categories.includes(category)
                          ? formData.categories.filter((c) => c !== category)
                          : [...formData.categories, category],
                      })
                    }}
                    className={`rounded-full border px-3 py-1 text-sm transition-colors ${
                      formData.categories.includes(category)
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-foreground hover:bg-accent"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </Field>
          )}
          <Field>
            <Label htmlFor="initial-value">Amount</Label>
            <CalculatorInput
              value={formData.amount}
              onChange={(val) => setFormData({ ...formData, amount: val })}
            />
          </Field>
        </FieldGroup>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button type="button" onClick={handleSubmit}>
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
