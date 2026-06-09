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
import { Textarea } from "../ui/textarea"
import { useState } from "react"
import { supabase } from "@/lib/supabase"
import type { Goal } from "@/types/Types"

export function GoalsDialog({ onAdd }: { onAdd: (goal: Goal) => void }) {
  const [formData, setFormData] = useState<Goal>({
    name: "",
    saved: 0,
    target_amount: 0,
    note: "",
    colour: "#000000",
  })
  const [error, setError] = useState("")
  const [open, setOpen] = useState(false)

  const handleSubmit = async () => {
    if (!formData.name || !formData.saved || !formData.target_amount) {
      setError("Please fill in correct details.")
      return
    }

    setError("")

    const {
      data: { user },
    } = await supabase.auth.getUser()

    const { data, error } = await supabase
      .from("goals")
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
      name: "",
      saved: 0,
      target_amount: 0,
      note: "",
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
      <form>
        <DialogTrigger asChild>
          <Button variant="outline">Create Goal</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>New Goal</DialogTitle>
            <DialogDescription>
              Create a new goal for your profile
            </DialogDescription>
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
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="button" onClick={handleSubmit}>
              Save changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
