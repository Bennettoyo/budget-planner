import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type SortingState,
} from "@tanstack/react-table"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { useMemo, useState } from "react"
import type { Account, Transaction } from "@/types/Types"
import { createColumns } from "./columns.tsx"

type Period = "week" | "month" | "year" | "all"

const filterByPeriod = (transactions: Transaction[], period: Period) => {
  if (period === "all") return transactions

  const now = new Date()
  const start = new Date()

  if (period === "week") start.setDate(now.getDate() - 7)
  if (period === "month") start.setDate(1)
  if (period === "year") start.setMonth(0, 1)

  return transactions.filter((t) => new Date(t.created_at) >= start)
}

export function TransactionsTable({
  transactions,
  accounts,
}: {
  transactions: Transaction[]
  accounts: Account[]
}) {
  const columns = createColumns(accounts)
  const [sorting, setSorting] = useState<SortingState>([])
  const [period, setPeriod] = useState<Period>("month")

  const filteredTransactions = useMemo(
    () => filterByPeriod(transactions, period),
    [transactions, period]
  )

  const table = useReactTable({
    data: filteredTransactions,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    state: { sorting },
    initialState: {
      pagination: {
        pageSize: 7,
      },
    },
  })

  const periods: { label: string; value: Period }[] = [
    { label: "This Week", value: "week" },
    { label: "This Month", value: "month" },
    { label: "This Year", value: "year" },
    { label: "All Time", value: "all" },
  ]

  const handlePeriodChange = (newPeriod: Period) => {
    setPeriod(newPeriod)
    table.setPageIndex(0)
  }

  return (
    <div>
      <div className="mb-4 flex gap-2">
        {periods.map((p) => (
          <Button
            key={p.value}
            size="sm"
            variant={period === p.value ? "default" : "outline"}
            onClick={() => handlePeriodChange(p.value)}
          >
            {p.label}
          </Button>
        ))}
      </div>
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No transactions yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end gap-2 py-4">
        <Button
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </Button>
        <Button
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
        </Button>
      </div>
    </div>
  )
}
