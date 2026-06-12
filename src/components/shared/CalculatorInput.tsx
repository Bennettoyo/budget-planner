import { useState } from "react"
import { Button } from "@/components/ui/button"

interface CalculatorInputProps {
  value: number
  onChange: (value: number) => void
}

export function CalculatorInput({ value, onChange }: CalculatorInputProps) {
  const [display, setDisplay] = useState(value === 0 ? "" : String(value))

  const handlePress = (val: string) => {
    if (val === "C") {
      setDisplay("")
      onChange(0)
      return
    }

    if (val === "⌫") {
      const newDisplay = display.slice(0, -1)
      setDisplay(newDisplay)
      onChange(parseFloat(newDisplay) || 0)
      return
    }

    if (val === "=") {
      try {
        const result = String(eval(display))
        setDisplay(result)
        onChange(parseFloat(result))
      } catch {
        setDisplay("Error")
      }
      return
    }

    // prevent multiple decimals
    if (val === "." && display.includes(".")) return

    const newDisplay = display + val
    setDisplay(newDisplay)

    const parsed = parseFloat(newDisplay)
    if (!isNaN(parsed)) onChange(parsed)
  }

  const buttons = [
    "7",
    "8",
    "9",
    "C",
    "4",
    "5",
    "6",
    "⌫",
    "1",
    "2",
    "3",
    "+",
    "0",
    ".",
    "=",
    "-",
  ]

  return (
    <div className="flex flex-col gap-2">
      <div className="min-h-10 rounded-md border p-3 text-right font-mono text-lg">
        £{display || "0"}
      </div>
      <div className="grid grid-cols-4 gap-1">
        {buttons.map((btn) => (
          <Button
            key={btn}
            type="button"
            variant={
              ["C", "⌫"].includes(btn)
                ? "destructive"
                : btn === "="
                  ? "default"
                  : "outline"
            }
            className="h-10"
            onClick={() => handlePress(btn)}
          >
            {btn}
          </Button>
        ))}
      </div>
    </div>
  )
}
