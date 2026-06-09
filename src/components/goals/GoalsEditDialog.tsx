import { useState } from "react"
import { supabase } from "@/lib/supabase"
import type { Goal } from "@/types/Types"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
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
        {/* <DialogTrigger asChild>
          <Button variant="outline">Edit Goal</Button>
        </DialogTrigger> */}
        <DialogContent className="sm:max-w-sm">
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
              <Input
                id="target-amount"
                name="target-amount"
                type="number"
                value={formData.target_amount}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    target_amount: parseFloat(e.target.value),
                  })
                }
              />
            </Field>
            <Field>
              <Label htmlFor="saved">Saved Already</Label>
              <Input
                id="saved"
                name="saved"
                type="number"
                value={formData.saved}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    saved: parseFloat(e.target.value),
                  })
                }
              />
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
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="button" onClick={handleUpdate}>
              Save changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
