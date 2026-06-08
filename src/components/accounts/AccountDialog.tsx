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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select"
import { useState } from "react"
import type { Account } from "@/types/Types"
import { supabase } from "@/lib/supabase"
import { Plus } from "lucide-react"

export function AccountDialog({
  onAdd,
}: {
  onAdd: (account: Account) => void
}) {
  const [formData, setFormData] = useState<Account>({
    account_name: "",
    bank_number: "",
    type: "",
    initial_value: 0,
    currency: "",
    colour: "#000000",
  })
  const [error, setError] = useState("")
  const [open, setOpen] = useState(false)

  const handleSubmit = async () => {
    if (!formData.account_name || !formData.type || !formData.currency) {
      setError("Please fill in account name, type and currency.")
      return
    }

    setError("")

    const {
      data: { user },
    } = await supabase.auth.getUser()

    const { data, error } = await supabase
      .from("accounts")
      .insert({ ...formData, user_id: user?.id })
      .select()
      .single()

    if (error) console.error(error)
    else {
      onAdd(data)
      setOpen(false)
    }
  }

  const clearDialog = () => {
    setFormData({
      account_name: "",
      bank_number: "",
      type: "",
      initial_value: 0,
      currency: "",
      colour: "#000000",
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
        {/* <Button variant="outline">Add Account</Button> */}
        <div className="flex cursor-pointer items-center justify-center gap-1 rounded-full border-2 border-blue-400 p-5 font-bold text-blue-400 transition-opacity hover:opacity-80">
          <span>Add Account</span>
          <Plus className="h-4 w-4" />
        </div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>New Account</DialogTitle>
          <DialogDescription>
            Create a new account for your profile
          </DialogDescription>
        </DialogHeader>
        <FieldGroup>
          <Field>
            <Label htmlFor="account-name">Account Name</Label>
            <Input
              id="account-name"
              name="account-name"
              value={formData.account_name}
              onChange={(e) =>
                setFormData({ ...formData, account_name: e.target.value })
              }
            />
          </Field>
          <Field>
            <Label htmlFor="bank-number">Bank Account Number</Label>
            <Input
              id="bank-number"
              name="bank-number"
              value={formData.bank_number}
              onChange={(e) =>
                setFormData({ ...formData, bank_number: e.target.value })
              }
            />
          </Field>
          <Field>
            <Label htmlFor="type">Type</Label>
            <Select
              value={formData.type}
              onValueChange={(val) => setFormData({ ...formData, type: val })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="general">General</SelectItem>
                <SelectItem value="cash">Cash</SelectItem>
                <SelectItem value="current">Current</SelectItem>
                <SelectItem value="credit">Credit Card</SelectItem>
                <SelectItem value="savings">Savings Account</SelectItem>
                <SelectItem value="bonus">Bonus</SelectItem>
                <SelectItem value="insurance">Insurance</SelectItem>
                <SelectItem value="investment">Investment</SelectItem>
                <SelectItem value="loan">Loan</SelectItem>
                <SelectItem value="mortgage">Mortgage</SelectItem>
                <SelectItem value="overdraft">
                  Account with Overdraft
                </SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <Label htmlFor="initial-value">Initial Value</Label>
            <Input
              id="initial-value"
              name="initial-value"
              type="number"
              value={formData.initial_value}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  initial_value: parseFloat(e.target.value),
                })
              }
            />
          </Field>
          <Field>
            <Label htmlFor="currency">Currency</Label>
            <Select
              value={formData.currency}
              onValueChange={(val) =>
                setFormData({ ...formData, currency: val })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select currency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="gbp">GBP £</SelectItem>
                <SelectItem value="usd">USD $</SelectItem>
                <SelectItem value="eur">EUR €</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <Label htmlFor="colour">Colour</Label>
            <Input
              className="border-none p-0"
              id="colour"
              name="colour"
              type="color"
              value={formData.colour}
              onChange={(e) =>
                setFormData({ ...formData, colour: e.target.value })
              }
            />
          </Field>
        </FieldGroup>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button type="button" onClick={handleSubmit}>
            Save changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
