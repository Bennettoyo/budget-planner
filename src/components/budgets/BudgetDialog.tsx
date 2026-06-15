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
import { CATEGORIES, type Budget } from "@/types/Types"
import { useState } from "react"
import { supabase } from "@/lib/supabase"
import { CurrencyInput } from "../shared/CurrencyInput"

export function BudgetDialog({ onAdd }: { onAdd: (budget: Budget) => void }) {
  const [formData, setFormData] = useState<Budget>({
    name: "",
    amount: 0,
    categories: [],
    period: "",
  })
  const [error, setError] = useState("")
  const [open, setOpen] = useState(false)

  const handleSubmit = async () => {
    if (
      !formData.name ||
      !formData.amount ||
      !formData.categories ||
      !formData.period
    ) {
      setError("Please fill in correct details.")
      return
    }

    setError("")

    const {
      data: { user },
    } = await supabase.auth.getUser()

    const { data, error } = await supabase
      .from("budgets")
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
      amount: 0,
      categories: [],
      period: "",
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
          <Button>Create Budget</Button>
        </DialogTrigger>
        <DialogContent
          onOpenAutoFocus={(e) => e.preventDefault()}
          className="max-h-[90vh] w-full max-w-[95vw] overflow-y-auto sm:max-w-sm"
        >
          <DialogHeader>
            <DialogTitle>Budget</DialogTitle>
            <DialogDescription>Create a new budget</DialogDescription>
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
              <CurrencyInput
                id="amount"
                name="amount"
                value={formData.amount}
                onChange={(val) => setFormData({ ...formData, amount: val })}
              />
            </Field>
            <Field>
              <Label>Categories</Label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setFormData({
                        ...formData,
                        categories: formData.categories.includes(category)
                          ? formData.categories.filter((c) => c !== category)
                          : [...formData.categories, category],
                      })
                    }}
                    className={`rounded-full border px-3 py-1 text-sm transition-colors ${
                      formData.categories.includes(category)
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-foreground hover:bg-accent"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </Field>
          </FieldGroup>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" onClick={handleSubmit}>
              Save changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
