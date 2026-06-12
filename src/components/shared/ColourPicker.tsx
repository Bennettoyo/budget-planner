const PRESET_COLOURS = [
  "#ef4444", // red
  "#f97316", // orange
  "#eab308", // yellow
  "#22c55e", // green
  "#14b8a6", // teal
  "#3b82f6", // blue
  "#8b5cf6", // purple
  "#ec4899", // pink
  "#64748b", // slate
  "#000000", // black
]

interface ColourPickerProps {
  value: string
  onChange: (colour: string) => void
}

export function ColourPicker({ value, onChange }: ColourPickerProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {PRESET_COLOURS.map((colour) => (
        <button
          key={colour}
          type="button"
          onClick={() => onChange(colour)}
          className={`h-8 w-8 rounded-full transition-all ${
            value === colour
              ? "scale-110 ring-2 ring-primary ring-offset-2"
              : "hover:scale-110"
          }`}
          style={{ backgroundColor: colour }}
        />
      ))}
    </div>
  )
}
