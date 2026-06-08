import { ProgressWithLabel } from "../shared/ProgressWithLabel"
import { BudgetDialog } from "./BudgetDialog"

function Budgets() {
  return (
    <div className="p-3">
      <h1 className="mb-5 font-bold">Budgets</h1>
      <div className="mb-5 flex flex-col gap-10">
        <ProgressWithLabel />
        <ProgressWithLabel />
        <ProgressWithLabel />
        <ProgressWithLabel />
        <ProgressWithLabel />
        <ProgressWithLabel />
        <ProgressWithLabel />
      </div>
      <BudgetDialog />
    </div>
  )
}

export default Budgets
