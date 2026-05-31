"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Target, Calendar } from "lucide-react"

interface FinancialGoal {
  id: string
  title: string
  targetAmount: number
  currentAmount: number
  deadline: string
  category: string
  priority: "high" | "medium" | "low"
}

export function GoalsTracker() {
  const goals: FinancialGoal[] = [
    {
      id: "1",
      title: "Emergency Fund",
      targetAmount: 15000,
      currentAmount: 12450,
      deadline: "2025-12-31",
      category: "Safety Net",
      priority: "high",
    },
    {
      id: "2",
      title: "Home Down Payment",
      targetAmount: 50000,
      currentAmount: 18500,
      deadline: "2027-06-30",
      category: "Real Estate",
      priority: "high",
    },
    {
      id: "3",
      title: "Vacation Fund",
      targetAmount: 5000,
      currentAmount: 2800,
      deadline: "2025-06-30",
      category: "Travel",
      priority: "medium",
    },
    {
      id: "4",
      title: "Education Upgrade",
      targetAmount: 8000,
      currentAmount: 3200,
      deadline: "2026-01-31",
      category: "Learning",
      priority: "low",
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-400"
      case "medium":
        return "text-yellow-400"
      case "low":
        return "text-blue-400"
      default:
        return "text-slate-400"
    }
  }

  const getPriorityBgColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500/10 border-red-500/20"
      case "medium":
        return "bg-yellow-500/10 border-yellow-500/20"
      case "low":
        return "bg-blue-500/10 border-blue-500/20"
      default:
        return "bg-slate-500/10 border-slate-500/20"
    }
  }

  return (
    <div className="space-y-6">
      <Card className="p-6 border-blue-500/20">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">Financial Goals</h3>
            <p className="text-slate-400">Track progress towards your financial milestones</p>
          </div>
          <Target className="w-8 h-8 text-blue-400" />
        </div>

        <div className="space-y-4">
          {goals.map((goal) => {
            const progressPercent = (goal.currentAmount / goal.targetAmount) * 100
            const daysLeft = Math.ceil(
              (new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24),
            )

            return (
              <div key={goal.id} className={`p-4 rounded-lg border ${getPriorityBgColor(goal.priority)}`}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-white text-lg">{goal.title}</h4>
                    <p className="text-xs text-slate-400">{goal.category}</p>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded ${getPriorityColor(goal.priority)}`}>
                    {goal.priority.toUpperCase()}
                  </span>
                </div>

                <div className="space-y-3">
                  {/* Progress Bar */}
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-300">
                        ${goal.currentAmount.toLocaleString()} / ${goal.targetAmount.toLocaleString()}
                      </span>
                      <span className="text-slate-300 font-semibold">{Math.round(progressPercent)}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-teal-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progressPercent}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {daysLeft} days remaining
                    </span>
                    <span>Target: {new Date(goal.deadline).toLocaleDateString()}</span>
                  </div>

                  {/* AI Insight */}
                  <div className="pt-2 border-t border-slate-600">
                    <p className="text-xs text-slate-300">
                      <span className="font-semibold text-blue-400">AI Insight:</span> On current pace, you'll reach
                      this goal in {Math.round((goal.targetAmount - goal.currentAmount) / 500)} months with $500/month
                      contributions.
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Add Goal Button */}
      <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Add New Goal</Button>
    </div>
  )
}
