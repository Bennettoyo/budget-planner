import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import type { Goal } from "@/types/Types"
import { Field, FieldLabel } from "@/components/ui/field"
import { Progress } from "@/components/ui/progress"
import { GoalsDialog } from "./GoalsDialog"
import { GoalsEditDialog } from "./GoalsEditDialog"

function Goals() {
  const [goals, setGoals] = useState<Goal[]>([])
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null)

  useEffect(() => {
    const fetchGoals = async () => {
      const { data, error } = await supabase.from("goals").select("*")
      if (error) console.error(error)
      else setGoals(data)
    }

    fetchGoals()
  }, [])

  const handleAddGoal = (newGoal: Goal) => {
    setGoals([...goals, newGoal])
  }

  const handleUpdateGoal = (updated: Goal) => {
    setGoals(goals.map((a) => (a.id === updated.id ? updated : a)))
    setSelectedGoal(null)
  }

  const handleDeleteGoal = (id: number) => {
    setGoals(goals.filter((a) => a.id !== id))
    setSelectedGoal(null)
  }

  return (
    <div className="p-3">
      <h1 className="mb-5 font-bold">Goals</h1>
      <div className="mb-5 flex flex-col gap-10">
        {goals.map((goal) => (
          <div key={goal.id}>
            <GoalCard
              key={goal.id}
              goal={goal}
              onClick={() => setSelectedGoal(goal)}
            />
          </div>
        ))}
      </div>
      <GoalsDialog onAdd={handleAddGoal} />
      {selectedGoal && (
        <GoalsEditDialog
          goal={selectedGoal}
          onUpdate={handleUpdateGoal}
          onDelete={handleDeleteGoal}
          onClose={() => setSelectedGoal(null)}
        />
      )}
    </div>
  )
}

function GoalCard({ goal, onClick }: { goal: Goal; onClick: () => void }) {
  const percentage = Math.round((goal.saved / goal.target_amount) * 100)

  return (
    <div onClick={onClick}>
      <Field className="w-full max-w-sm">
        <FieldLabel htmlFor={`progress-${goal.id}`}>
          <div className="flex items-center gap-2">
            <div
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: goal.colour }}
            />
            <span>{goal.name}</span>
          </div>
          <span className="ml-auto">
            <span className="mr-5">
              £{goal.saved} / £{goal.target_amount}
            </span>
            {percentage}%
          </span>
        </FieldLabel>
        <Progress
          value={percentage}
          id={`progress-${goal.id}`}
          indicatorStyle={{ backgroundColor: goal.colour }}
        />
      </Field>
    </div>
  )
}

export default Goals
