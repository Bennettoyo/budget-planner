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
import { CurrencyInput } from "../shared/CurrencyInput"
import { ColourPicker } from "../shared/ColourPicker"

export function AccountDialog({
  onAdd,
}: {
  onAdd: (account: Account) => void
}) {
  const [formData, setFormData] = useState<Account>({
    account_name: "",
    type: "",
    initial_value: 0,
    colour: "#000000",
  })
  const [error, setError] = useState("")
  const [open, setOpen] = useState(false)

  const handleSubmit = async () => {
    if (!formData.account_name || !formData.type) {
      setError("Please fill in correct details.")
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
      type: "",
      initial_value: 0,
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
        <div className="flex cursor-pointer items-center justify-center gap-1 rounded-full border-2 border-blue-400 p-5 font-bold text-blue-400 transition-opacity hover:opacity-80">
          <Plus className="h-4 w-4" />
        </div>
      </DialogTrigger>
      <DialogContent
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="max-h-[90vh] w-full max-w-[95vw] overflow-y-auto sm:max-w-sm"
      >
        <DialogHeader>
          <DialogTitle>New Account</DialogTitle>
          <DialogDescription>Create a new account</DialogDescription>
        </DialogHeader>
        <FieldGroup>
          <Field>
            <Label htmlFor="account-name">Account Name</Label>
            <Input
              id="account-name"
              name="account-name"
              maxLength={20}
              value={formData.account_name}
              onChange={(e) =>
                setFormData({ ...formData, account_name: e.target.value })
              }
            />
            <p className="text-right text-xs text-muted-foreground">
              {formData.account_name.length}/20
            </p>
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
                <SelectItem value="current">Current</SelectItem>
                <SelectItem value="cash">Cash</SelectItem>
                <SelectItem value="credit">Credit Card</SelectItem>
                <SelectItem value="savings">Savings Account</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <Label htmlFor="amount">Initial Amount</Label>
            <CurrencyInput
              id="amount"
              name="amount"
              value={formData.initial_value}
              onChange={(val) =>
                setFormData({ ...formData, initial_value: val })
              }
            />
          </Field>
          <Field>
            <Label>Colour</Label>
            <ColourPicker
              value={formData.colour}
              onChange={(colour) => setFormData({ ...formData, colour })}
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
