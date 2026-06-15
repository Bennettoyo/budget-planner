import { useState } from "react"
import { supabase } from "@/lib/supabase"
import type { Goal } from "@/types/Types"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  // DialogTrigger,
} from "../ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "../ui/textarea"
import { CurrencyInput } from "../shared/CurrencyInput"
import { ColourPicker } from "../shared/ColourPicker"

export function GoalsEditDialog({
  goal,
  onUpdate,
  onDelete,
  onClose,
}: {
  goal: Goal
  onUpdate: (goal: Goal) => void
  onDelete: (id: number) => void
  onClose: () => void
}) {
  const [formData, setFormData] = useState<Goal>({ ...goal })
  const [error, setError] = useState("")

  const handleUpdate = async () => {
    if (!formData.name || !formData.saved || !formData.target_amount) {
      setError("Please fill in details.")
      return
    }

    const { data, error } = await supabase
      .from("goals")
      .update(formData)
      .eq("id", goal.id)
      .select()
      .single()

    if (error) console.error(error)
    else onUpdate(data)
  }

  const handleDelete = async () => {
    const { error } = await supabase.from("goals").delete().eq("id", goal.id)

    if (error) console.error(error)
    else onDelete(goal.id!)
  }

  return (
    <Dialog
      open={true}
      onOpenChange={(isOpen) => {
        if (!isOpen) onClose()
      }}
    >
      <form>
        <DialogContent
          onOpenAutoFocus={(e) => e.preventDefault()}
          className="max-h-[90vh] w-full max-w-[95vw] overflow-y-auto sm:max-w-sm"
        >
          <DialogHeader>
            <DialogTitle>Edit Goal</DialogTitle>
            <DialogDescription>Make changes to your goal</DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </Field>
            <Field>
              <Label htmlFor="target-amount">Target Amount</Label>
              <CurrencyInput
                id="target-amount"
                name="target-amount"
                value={formData.target_amount}
                onChange={(val) =>
                  setFormData({ ...formData, target_amount: val })
                }
              />
            </Field>
            <Field>
              <Label htmlFor="saved">Saved Already</Label>
              <CurrencyInput
                id="saved"
                name="saved"
                value={formData.saved}
                onChange={(val) => setFormData({ ...formData, saved: val })}
              />
            </Field>
            <Field>
              <Label>Colour</Label>
              <ColourPicker
                value={formData.colour}
                onChange={(colour) => setFormData({ ...formData, colour })}
              />
            </Field>
            <Field>
              <Label htmlFor="note">Note</Label>
              <Textarea
                placeholder="Type your note here."
                value={formData.note}
                onChange={(e) =>
                  setFormData({ ...formData, note: e.target.value })
                }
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
      </form>
    </Dialog>
  )
}
