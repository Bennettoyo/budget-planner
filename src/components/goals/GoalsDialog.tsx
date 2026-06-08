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

export function GoalsDialog() {
  return (
    <Dialog>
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
              <Input id="name" name="name" />
            </Field>
            <Field>
              <Label htmlFor="target-amount">Target Amount</Label>
              <Input id="target-amount" name="target-amount" type="number" />
            </Field>
            <Field>
              <Label htmlFor="saved">Saved Already</Label>
              <Input id="saved" name="saved" type="number" />
            </Field>
            <Field>
              <Label htmlFor="colour">Colour</Label>
              <Input
                className="border-none p-0"
                id="colour"
                name="colour"
                type="color"
              />
            </Field>
            <Field>
              <Label htmlFor="note">Note</Label>
              <Textarea placeholder="Type your note here." />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
