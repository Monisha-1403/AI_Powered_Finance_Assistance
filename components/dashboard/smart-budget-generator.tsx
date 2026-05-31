"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts"
import { Lightbulb, Target } from "lucide-react"
import jsPDF from "jspdf"

interface BudgetAllocation {
  category: string
  recommended: number
  current: number
  variance: number
}

export function SmartBudgetGenerator() {
  const [showTimePeriodSelector, setShowTimePeriodSelector] = useState(true)
  const [timePeriod, setTimePeriod] = useState<"weekly" | "monthly" | "yearly" | null>(null)
  const [showBudgetForm, setShowBudgetForm] = useState(false)

  const monthlyIncome = 5000
  const historicalSpending = [
    { category: "Food & Dining", avg: 450, percentage: 9 },
    { category: "Transportation", avg: 280, percentage: 5.6 },
    { category: "Entertainment", avg: 180, percentage: 3.6 },
    { category: "Shopping", avg: 320, percentage: 6.4 },
    { category: "Utilities", avg: 200, percentage: 4 },
    { category: "Healthcare", avg: 100, percentage: 2 },
    { category: "Savings", avg: 1500, percentage: 30 },
    { category: "Emergency Fund", avg: 750, percentage: 15 },
    { category: "Investments", avg: 620, percentage: 12.4 },
  ]

  const budgetAllocation: BudgetAllocation[] = historicalSpending.map((item) => ({
    category: item.category,
    recommended: item.avg,
    current: Math.round(item.avg * (0.8 + Math.random() * 0.4)),
    variance: Math.round(Math.random() * 20 - 10),
  }))

  const budgetTrendData = [
    { month: "Jan", allocated: 2000, spent: 1850 },
    { month: "Feb", allocated: 2100, spent: 2050 },
    { month: "Mar", allocated: 2200, spent: 2100 },
    { month: "Apr", allocated: 2250, spent: 2200 },
    { month: "May", allocated: 2300, spent: 2250 },
    { month: "Jun", allocated: 2350, spent: 2300 },
  ]

  const totalRecommended = budgetAllocation.reduce((sum, b) => sum + b.recommended, 0)
  const totalCurrent = budgetAllocation.reduce((sum, b) => sum + b.current, 0)
  const totalVariance = totalCurrent - totalRecommended

  const downloadBudgetPDF = () => {
    const doc = new jsPDF()
    doc.setFontSize(16)
    doc.text("Wealth - Budget Report", 20, 20)
    doc.setFontSize(10)
    doc.text(`Period: ${timePeriod || "Monthly"}`, 20, 30)
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, 37)

    let y = 50
    doc.text("Budget Allocation by Category:", 20, y)
    y += 10

    budgetAllocation.forEach((allocation) => {
      doc.text(
        `${allocation.category}: ₹${allocation.recommended.toFixed(2)} (Recommended) / ₹${allocation.current.toFixed(2)} (Current)`,
        25,
        y,
      )
      y += 7
    })

    doc.text(`Total Recommended: ₹${totalRecommended.toFixed(2)}`, 20, y + 5)
    doc.text(`Total Current: ₹${totalCurrent.toFixed(2)}`, 20, y + 12)
    doc.text(`Variance: ₹${totalVariance.toFixed(2)}`, 20, y + 19)

    doc.save(`Wealth_Budget_Report_${timePeriod || "Monthly"}.pdf`)
  }

  if (showTimePeriodSelector && !timePeriod) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <Card className="p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold mb-6">Select Budget Period</h2>
          <p className="text-muted-foreground mb-6">Choose the time period for your budget plan:</p>

          <div className="space-y-3">
            <Button
              onClick={() => {
                setTimePeriod("weekly")
                setShowTimePeriodSelector(false)
              }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              Weekly Budget
            </Button>
            <Button
              onClick={() => {
                setTimePeriod("monthly")
                setShowTimePeriodSelector(false)
              }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              Monthly Budget
            </Button>
            <Button
              onClick={() => {
                setTimePeriod("yearly")
                setShowTimePeriodSelector(false)
              }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              Yearly Budget
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Budget Summary */}
      <Card className="p-6 border-blue-500/20 bg-gradient-to-r from-blue-600/10 to-teal-600/10">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold mb-2">Smart Budget Allocation</h3>
            <p className="text-muted-foreground">AI-generated budget based on your income and spending patterns</p>
          </div>
          <Target className="w-8 h-8 text-blue-400" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-muted rounded-lg p-4">
            <p className="text-muted-foreground text-sm mb-1">Monthly Income</p>
            <p className="text-2xl font-bold">₹{monthlyIncome.toLocaleString()}</p>
          </div>
          <div className="bg-muted rounded-lg p-4">
            <p className="text-muted-foreground text-sm mb-1">Recommended Budget</p>
            <p className="text-2xl font-bold">₹{totalRecommended.toLocaleString()}</p>
          </div>
          <div className="bg-muted rounded-lg p-4">
            <p className="text-muted-foreground text-sm mb-1">Current Spending</p>
            <p className="text-2xl font-bold">₹{totalCurrent.toLocaleString()}</p>
          </div>
          <div className={`rounded-lg p-4 ${totalVariance > 0 ? "bg-red-500/20" : "bg-green-500/20"}`}>
            <p className="text-muted-foreground text-sm mb-1">Variance</p>
            <p className={`text-2xl font-bold ${totalVariance > 0 ? "text-red-400" : "text-green-400"}`}>
              {totalVariance > 0 ? "+" : ""}₹{totalVariance.toLocaleString()}
            </p>
          </div>
        </div>
      </Card>

      {/* Budget Comparison Chart */}
      <Card className="p-6">
        <h3 className="text-xl font-bold mb-4">Recommended vs Current Budget</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={budgetAllocation}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" angle={-45} textAnchor="end" height={80} />
            <YAxis />
            <Tooltip formatter={(value) => `₹${(value as number).toFixed(2)}`} />
            <Legend />
            <Bar dataKey="recommended" fill="#10b981" name="Recommended" />
            <Bar dataKey="current" fill="#3b82f6" name="Current" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Budget Trend */}
      <Card className="p-6">
        <h3 className="text-xl font-bold mb-4">Budget Adherence Trend</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={budgetTrendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => `₹${(value as number).toFixed(2)}`} />
            <Legend />
            <Line type="monotone" dataKey="allocated" stroke="#f59e0b" strokeWidth={2} name="Budget Allocated" />
            <Line type="monotone" dataKey="spent" stroke="#ef4444" strokeWidth={2} name="Actually Spent" />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Category Breakdown */}
      <Card className="p-6">
        <h3 className="text-xl font-bold mb-4">Detailed Category Breakdown</h3>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {budgetAllocation.map((item, idx) => {
            const percentOfIncome = (item.recommended / monthlyIncome) * 100
            const isOverBudget = item.current > item.recommended
            return (
              <div key={idx} className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold">{item.category}</h4>
                  <span className={`text-sm font-bold ${isOverBudget ? "text-red-600" : "text-green-600"}`}>
                    {isOverBudget ? "Over" : "Under"} by ₹{Math.abs(item.variance)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                  <span>Recommended: ₹{item.recommended}</span>
                  <span>Current: ₹{item.current}</span>
                </div>
                <div className="w-full bg-border rounded-full h-2 relative">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-teal-500 h-2 rounded-full"
                    style={{ width: `${Math.min((item.recommended / monthlyIncome) * 100, 100)}%` }}
                  ></div>
                  {item.current > item.recommended && (
                    <div
                      className="absolute top-0 h-2 bg-red-500 rounded-full"
                      style={{
                        left: `${(item.recommended / monthlyIncome) * 100}%`,
                        width: `${((item.current - item.recommended) / monthlyIncome) * 100}%`,
                      }}
                    ></div>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-1">{percentOfIncome.toFixed(1)}% of income</p>
              </div>
            )
          })}
        </div>
      </Card>

      {/* AI Recommendations */}
      <Card className="p-6">
        <div className="flex items-start gap-3">
          <Lightbulb className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-4">Budget Optimization Recommendations</h3>
            <ul className="space-y-2 text-foreground">
              <li className="flex gap-2">
                <span className="text-blue-400">•</span>
                <span>
                  Your Food & Dining expenses are 15% above recommended. Consider meal prepping to reduce dining out.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-400">•</span>
                <span>Shopping expenses show 25% variance. Implement the 24-hour rule before purchases.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-400">•</span>
                <span>Your savings rate is excellent at 30%. Consider increasing investment allocations.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-400">•</span>
                <span>Automate your budget by setting up recurring transfers to savings/investment accounts.</span>
              </li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button onClick={downloadBudgetPDF} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
          Generate Budget PDF
        </Button>
        <Button className="flex-1 bg-teal-600 hover:bg-teal-700 text-white" onClick={() => setShowBudgetForm(true)}>
          Add Budget
        </Button>
        <Button onClick={() => setShowBudgetForm(true)} className="flex-1 bg-purple-600 hover:bg-purple-700 text-white">
          Set Goals
        </Button>
      </div>

      {/* Add Budget/Goals Modal */}
      {showBudgetForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md p-8 relative">
            <button
              onClick={() => setShowBudgetForm(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-6">Add Budget & Set Goals</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Entertainment"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Monthly Limit (₹)</label>
                <input
                  type="number"
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Goal Type</label>
                <select className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Budget Limit</option>
                  <option>Savings Goal</option>
                  <option>Investment Goal</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">Save</Button>
                <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setShowBudgetForm(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
