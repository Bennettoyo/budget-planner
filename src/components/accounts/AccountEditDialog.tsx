import { useState } from "react"
import { supabase } from "@/lib/supabase"
import type { Account } from "@/types/Types"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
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

export function AccountEditDialog({
  account,
  onUpdate,
  onDelete,
  onClose,
}: {
  account: Account
  onUpdate: (account: Account) => void
  onDelete: (id: number) => void
  onClose: () => void
}) {
  const [formData, setFormData] = useState<Account>({ ...account })
  const [error, setError] = useState("")

  const handleUpdate = async () => {
    if (!formData.account_name || !formData.type || !formData.currency) {
      setError("Please fill in account name, type and currency.")
      return
    }

    const { data, error } = await supabase
      .from("accounts")
      .update(formData)
      .eq("id", account.id)
      .select()
      .single()

    if (error) console.error(error)
    else onUpdate(data)
  }

  const handleDelete = async () => {
    const { error } = await supabase
      .from("accounts")
      .delete()
      .eq("id", account.id)

    if (error) console.error(error)
    else onDelete(account.id!)
  }

  return (
    <Dialog
      open={true}
      onOpenChange={(isOpen) => {
        if (!isOpen) onClose()
      }}
    >
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Edit Account</DialogTitle>
          <DialogDescription>Update or delete this account</DialogDescription>
        </DialogHeader>
        <FieldGroup>
          <Field>
            <Label htmlFor="account-name">Account Name</Label>
            <Input
              id="account-name"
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
          <Button variant="destructive" type="button" onClick={handleDelete}>
            Delete
          </Button>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button type="button" onClick={handleUpdate}>
            Save changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
