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
import { CurrencyInput } from "../shared/CurrencyInput"
import { ColourPicker } from "../shared/ColourPicker"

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
          <Button>Create Goal</Button>
        </DialogTrigger>
        <DialogContent
          onOpenAutoFocus={(e) => e.preventDefault()}
          className="max-h-[90vh] w-full max-w-[95vw] overflow-y-auto sm:max-w-sm"
        >
          <DialogHeader>
            <DialogTitle>New Goal</DialogTitle>
            <DialogDescription>Create a new goal</DialogDescription>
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
