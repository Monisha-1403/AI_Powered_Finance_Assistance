"use client"

import { Card } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { TrendingUp, AlertTriangle, CheckCircle } from "lucide-react"

interface HealthMetrics {
  savingsRate: number
  spendingDiscipline: number
  investmentDiversity: number
  debtRatio: number
  emergencyFund: number
}

export function FinancialHealthScore({ metrics }: { metrics?: HealthMetrics }) {
  const defaultMetrics: HealthMetrics = metrics || {
    savingsRate: 75,
    spendingDiscipline: 82,
    investmentDiversity: 68,
    debtRatio: 45,
    emergencyFund: 90,
  }

  const overallScore = Math.round(
    (defaultMetrics.savingsRate +
      defaultMetrics.spendingDiscipline +
      defaultMetrics.investmentDiversity +
      (100 - defaultMetrics.debtRatio) +
      defaultMetrics.emergencyFund) /
      5,
  )

  const getScoreColor = (score: number) => {
    if (score >= 80) return "bg-green-500"
    if (score >= 60) return "bg-yellow-500"
    return "bg-red-500"
  }

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Excellent"
    if (score >= 60) return "Good"
    return "Needs Improvement"
  }

  return (
    <Card className="p-8 border-blue-500/20 bg-gradient-to-br from-slate-800 to-slate-900">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-2xl font-bold text-white mb-2">Financial Health Score</h3>
          <p className="text-slate-400">Comprehensive analysis of your financial well-being</p>
        </div>
        <div className="text-right">
          <p className="text-slate-400 text-sm mb-1">Overall Score</p>
          <p className="text-5xl font-bold text-white">{overallScore}</p>
          <p className="text-sm text-blue-400 font-semibold">{getScoreLabel(overallScore)}</p>
        </div>
      </div>

      {/* Circular Progress Indicator */}
      <div className="flex justify-center mb-8">
        <div className="relative w-32 h-32">
          <svg className="w-full h-full" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="55"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-slate-700"
            />
            <circle
              cx="60"
              cy="60"
              r="55"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeDasharray={`${(overallScore / 100) * 345.575} 345.575`}
              className={`text-green-500 transition-all duration-500 ${getScoreColor(overallScore)}`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold text-white">{overallScore}%</span>
          </div>
        </div>
      </div>

      {/* Detailed Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {[
          { label: "Savings", value: defaultMetrics.savingsRate, icon: CheckCircle },
          { label: "Discipline", value: defaultMetrics.spendingDiscipline, icon: TrendingUp },
          { label: "Investments", value: defaultMetrics.investmentDiversity, icon: TrendingUp },
          { label: "Debt Ratio", value: 100 - defaultMetrics.debtRatio, icon: AlertTriangle },
          { label: "Emergency Fund", value: defaultMetrics.emergencyFund, icon: CheckCircle },
        ].map((metric, idx) => {
          const Icon = metric.icon
          return (
            <div key={idx} className="bg-slate-700/50 rounded-lg p-4 text-center">
              <Icon className="w-5 h-5 mx-auto mb-2 text-blue-400" />
              <p className="text-xs text-slate-400 mb-1">{metric.label}</p>
              <p className="text-lg font-bold text-white">{metric.value}%</p>
            </div>
          )
        })}
      </div>

      {/* Recommendations */}
      {overallScore < 75 && (
        <Alert className="bg-yellow-500/10 border-yellow-500/20">
          <AlertTriangle className="h-4 w-4 text-yellow-600" />
          <AlertDescription className="text-yellow-600">
            Your financial health could be improved. Consider reviewing your spending patterns and increasing emergency
            fund savings.
          </AlertDescription>
        </Alert>
      )}
    </Card>
  )
}
