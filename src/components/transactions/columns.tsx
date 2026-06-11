import { ArrowUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Account, Transaction } from "@/types/Types"
import type { ColumnDef } from "@tanstack/react-table"

export const createColumns = (
  accounts: Account[]
): ColumnDef<Transaction>[] => [
  {
    accessorKey: "account_id",
    header: "Account",
    cell: ({ row }) => {
      const account = accounts.find((a) => a.id === row.getValue("account_id"))
      return <span>{account?.account_name ?? "Deleted Account"}</span>
    },
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => (
      <span
        className={`font-bold capitalize ${
          row.getValue("type") === "income"
            ? "text-green-500"
            : row.getValue("type") === "expense"
              ? "text-red-500"
              : "text-blue-500"
        }`}
      >
        {row.getValue("type")}
      </span>
    ),
  },
  {
    accessorKey: "categories",
    header: "Categories",
    cell: ({ row }) => {
      const categories = row.getValue("categories") as string[]
      return (
        <div className="flex flex-wrap gap-1">
          {categories?.map((c) => (
            <span key={c} className="rounded-full bg-muted px-2 py-0.5 text-xs">
              {c}
            </span>
          ))}
        </div>
      )
    },
  },
  {
    accessorKey: "amount",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Amount
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const amount = row.getValue("amount") as number
      const type = row.original.type
      return (
        <span
          className={`font-bold ${
            type === "income"
              ? "text-green-500"
              : type === "expense"
                ? "text-red-500"
                : "text-blue-500"
          }`}
        >
          {type === "income" ? "+" : type === "expense" ? "-" : ""}£
          {amount.toFixed(2)}
        </span>
      )
    },
  },
  {
    accessorKey: "created_at",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Date
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const date = new Date(row.getValue("created_at"))
      return <span>{date.toLocaleDateString("en-GB")}</span>
    },
  },
]
