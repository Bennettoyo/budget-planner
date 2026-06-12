import type { CurrencyInputProps } from "@/types/Types"

export function CurrencyInput({
  id,
  name,
  value,
  onChange,
}: CurrencyInputProps) {
  return (
    <div className="flex items-center rounded-md border border-input bg-background px-3">
      <span className="text-sm text-muted-foreground">£</span>
      <input
        id={id}
        name={name}
        type="number"
        step="0.01"
        min="0"
        className="flex-1 bg-transparent py-2 pl-1 text-sm outline-none"
        value={value === 0 ? "" : value}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        placeholder="0.00"
        onKeyDown={(e) => {
          if (
            e.key === "e" ||
            e.key === "E" ||
            e.key === "+" ||
            e.key === "-"
          ) {
            e.preventDefault()
          }
        }}
      />
    </div>
  )
}
