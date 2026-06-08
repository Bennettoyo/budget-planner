import { ProgressWithLabel } from "../shared/ProgressWithLabel"
import { GoalsDialog } from "./GoalsDialog"

function Goals() {
  return (
    <div className="p-3">
      <h1 className="mb-5 font-bold">Goals</h1>
      <div className="mb-5 flex flex-col gap-10">
        <ProgressWithLabel />
      </div>
      <GoalsDialog />
    </div>
  )
}

export default Goals
