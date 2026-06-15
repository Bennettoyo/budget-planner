import { useState } from "react"
import { supabase } from "@/lib/supabase"
import type { Account } from "@/types/Types"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ColourPicker } from "../shared/ColourPicker"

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
    if (!formData.account_name || !formData.type) {
      setError("Please fill in details.")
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
      <DialogContent
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="max-h-[90vh] w-full max-w-[95vw] overflow-y-auto sm:max-w-sm"
      >
        <DialogHeader>
          <DialogTitle>Edit Account</DialogTitle>
          <DialogDescription>Update or delete this account</DialogDescription>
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
            <Label>Colour</Label>
            <ColourPicker
              value={formData.colour}
              onChange={(colour) => setFormData({ ...formData, colour })}
            />
          </Field>
        </FieldGroup>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <DialogFooter>
          <Button variant="destructive" type="button" onClick={handleDelete}>
            Delete
          </Button>
          <Button type="button" onClick={handleUpdate}>
            Save changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
