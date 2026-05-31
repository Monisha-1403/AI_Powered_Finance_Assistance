"use client"

import { Card } from "@/components/ui/card"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { AlertCircle, Lightbulb, Target } from "lucide-react"

interface SpendingPattern {
  category: string
  amount: number
  trend: "up" | "down" | "stable"
  percentChange: number
  forecast: number
}

interface BehavioralInsight {
  title: string
  description: string
  severity: "info" | "warning" | "success"
  action: string
}

export function ExpenseIntelligence() {
  const spendingPatterns: SpendingPattern[] = [
    { category: "Food & Dining", amount: 450, trend: "up", percentChange: 15, forecast: 520 },
    { category: "Shopping", amount: 320, trend: "up", percentChange: 25, forecast: 400 },
    { category: "Entertainment", amount: 180, trend: "stable", percentChange: 2, forecast: 185 },
    { category: "Transportation", amount: 280, trend: "down", percentChange: -8, forecast: 260 },
    { category: "Utilities", amount: 120, trend: "stable", percentChange: 0, forecast: 120 },
  ]

  const behavioralInsights: BehavioralInsight[] = [
    {
      title: "Impulsive Shopping Detected",
      description:
        "Your shopping expenses increased 25% this month, mainly between 9 PM and 11 PM. This matches emotional spending triggers.",
      severity: "warning",
      action: "Set spending alerts for this time period",
    },
    {
      title: "Social Dining Pattern",
      description:
        "You spend more on dining when your friends are active on social media. Try planning meals in advance.",
      severity: "warning",
      action: "Create dining budget schedule",
    },
    {
      title: "Good Financial Discipline",
      description: "Transportation spending decreased 8% due to carpooling. Keep up this positive behavior!",
      severity: "success",
      action: "Continue current pattern",
    },
  ]

  const trendData = [
    { month: "Jan", actual: 2400, predicted: 2100, budget: 2500 },
    { month: "Feb", actual: 2210, predicted: 2200, budget: 2500 },
    { month: "Mar", actual: 2290, predicted: 2400, budget: 2500 },
    { month: "Apr", actual: 2000, predicted: 2000, budget: 2500 },
    { month: "May", actual: 2181, predicted: 2250, budget: 2500 },
    { month: "Jun", actual: 2500, predicted: 2600, budget: 2500 },
  ]

  const categoryDistribution = spendingPatterns.map((p) => ({
    name: p.category,
    value: p.amount,
  }))

  const colors = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"]

  return (
    <div className="space-y-6">
      {/* Spending Trends Chart */}
      <Card className="p-6 border-blue-500/20">
        <h3 className="text-xl font-bold mb-4">Spending Trends & Predictions</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #334155" }}
              labelStyle={{ color: "#f1f5f9" }}
            />
            <Legend />
            <Line type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={2} name="Actual" />
            <Line
              type="monotone"
              dataKey="predicted"
              stroke="#10b981"
              strokeWidth={2}
              strokeDasharray="5 5"
              name="Predicted"
            />
            <Line
              type="monotone"
              dataKey="budget"
              stroke="#f59e0b"
              strokeWidth={2}
              strokeDasharray="5 5"
              name="Budget"
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Category Distribution */}
      <Card className="p-6 border-blue-500/20">
        <h3 className="text-xl font-bold mb-4">Spending by Category</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={categoryDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name}: $${entry.value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #334155" }} />
            </PieChart>
          </ResponsiveContainer>

          <div className="space-y-3">
            {spendingPatterns.map((pattern, idx) => (
              <div key={idx} className="p-3 bg-slate-800/50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-white">{pattern.category}</span>
                  <span className="text-sm font-bold text-slate-200">${pattern.amount}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>
                    vs Budget: {pattern.percentChange > 0 ? "+" : ""}
                    {pattern.percentChange}%
                  </span>
                  <span
                    className={
                      pattern.trend === "up"
                        ? "text-red-400"
                        : pattern.trend === "down"
                          ? "text-green-400"
                          : "text-yellow-400"
                    }
                  >
                    {pattern.trend.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Behavioral Insights */}
      <Card className="p-6 border-blue-500/20">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-yellow-400" />
          AI Behavioral Insights
        </h3>
        <div className="space-y-4">
          {behavioralInsights.map((insight, idx) => {
            const bgColor =
              insight.severity === "warning"
                ? "bg-yellow-500/10 border-yellow-500/20"
                : insight.severity === "success"
                  ? "bg-green-500/10 border-green-500/20"
                  : "bg-blue-500/10 border-blue-500/20"

            const iconColor =
              insight.severity === "warning"
                ? "text-yellow-400"
                : insight.severity === "success"
                  ? "text-green-400"
                  : "text-blue-400"

            return (
              <div key={idx} className={`p-4 rounded-lg border ${bgColor}`}>
                <div className="flex items-start gap-3">
                  <AlertCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${iconColor}`} />
                  <div className="flex-1">
                    <h4 className="font-semibold text-white mb-1">{insight.title}</h4>
                    <p className="text-sm text-slate-300 mb-2">{insight.description}</p>
                    <button className="text-xs font-semibold text-blue-400 hover:text-blue-300">
                      {insight.action} →
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Spending Forecast */}
      <Card className="p-6 border-blue-500/20">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-blue-400" />
          Next Month Forecast (LSTM Prediction)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {spendingPatterns.map((pattern, idx) => (
            <div key={idx} className="bg-slate-800/50 rounded-lg p-4 text-center">
              <p className="text-xs text-slate-400 mb-2">{pattern.category}</p>
              <p className="text-lg font-bold text-white mb-1">${pattern.forecast}</p>
              <div className="flex items-center justify-center gap-1 text-xs">
                <span className={pattern.forecast > pattern.amount ? "text-red-400" : "text-green-400"}>
                  {pattern.forecast > pattern.amount ? "↑" : "↓"}
                </span>
                <span className="text-slate-400">
                  ${Math.abs(pattern.forecast - pattern.amount)}{" "}
                  {pattern.forecast > pattern.amount ? "increase" : "decrease"}
                </span>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-4 text-center">
          Predictions based on LSTM neural networks trained on your spending history and seasonal patterns
        </p>
      </Card>
    </div>
  )
}
