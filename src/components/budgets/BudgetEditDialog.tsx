import { useState } from "react"
import { supabase } from "@/lib/supabase"
import type { Budget } from "@/types/Types"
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select"
import { Checkbox } from "../ui/checkbox"

export function BudgetEditDialog({
  budget,
  onUpdate,
  onDelete,
  onClose,
}: {
  budget: Budget
  onUpdate: (budget: Budget) => void
  onDelete: (id: number) => void
  onClose: () => void
}) {
  const [formData, setFormData] = useState<Budget>({ ...budget })
  const [error, setError] = useState("")

  const handleUpdate = async () => {
    if (
      !formData.amount ||
      !formData.categories ||
      !formData.name ||
      !formData.period
    ) {
      setError("Please fill in details.")
      return
    }

    const { data, error } = await supabase
      .from("budgets")
      .update(formData)
      .eq("id", budget.id)
      .select()
      .single()

    if (error) console.error(error)
    else onUpdate(data)
  }

  const handleDelete = async () => {
    const { error } = await supabase
      .from("budgets")
      .delete()
      .eq("id", budget.id)

    if (error) console.error(error)
    else onDelete(budget.id!)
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
          <Button variant="outline">Create Budget</Button>
        </DialogTrigger> */}
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Budget</DialogTitle>
            <DialogDescription>
              Create a new budget for your profile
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
              <Label htmlFor="period">Period</Label>
              <Select
                value={formData.period}
                onValueChange={(val) =>
                  setFormData({ ...formData, period: val })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">Week</SelectItem>
                  <SelectItem value="month">Month</SelectItem>
                  <SelectItem value="year">Year</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <Label htmlFor="amount">Amount</Label>
              <Input
                id="amount"
                name="amount"
                type="number"
                value={formData.amount}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    amount: parseFloat(e.target.value),
                  })
                }
              />
            </Field>
            <Field>
              <Label>Categories</Label>
              <div className="flex flex-col gap-3">
                {[
                  "Food & Drinks",
                  "Shopping",
                  "Housing",
                  "Transportation",
                  "Life & Entertainment",
                  "Other",
                ].map((category) => (
                  <div key={category} className="flex items-center gap-2">
                    <Checkbox
                      id={category}
                      checked={formData.categories.includes(category)}
                      onCheckedChange={(checked) => {
                        setFormData({
                          ...formData,
                          categories: checked
                            ? [...formData.categories, category]
                            : formData.categories.filter((c) => c !== category),
                        })
                      }}
                    />
                    <Label htmlFor={category}>{category}</Label>
                  </div>
                ))}
              </div>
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
            <Button type="submit" onClick={handleUpdate}>
              Save changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
