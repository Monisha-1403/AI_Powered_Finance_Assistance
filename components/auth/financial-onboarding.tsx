"use client"

import { Card } from "@/components/ui/card"
import { TrendingUp, Target, Shield } from "lucide-react"

interface FinancialProfile {
  income: string
  savingsGoal: string
  riskAppetite: string
  investmentExperience: string
}

export function FinancialOnboarding({ profile }: { profile: FinancialProfile }) {
  const features = [
    {
      icon: TrendingUp,
      title: "Smart Expense Tracking",
      description: "AI-powered categorization and spending analysis",
    },
    {
      icon: Target,
      title: "Goal Planning",
      description: "Personalized financial goals based on your profile",
    },
    {
      icon: Shield,
      title: "Fraud Protection",
      description: "Real-time fraud detection and anomaly alerts",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600/10 to-teal-600/10 border border-blue-500/20 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">Your Financial Profile</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-slate-400 text-sm">Annual Income</p>
            <p className="text-white font-semibold">${Number(profile.income).toLocaleString()}</p>
          </div>
          <div>
            <p className="text-slate-400 text-sm">Savings Goal</p>
            <p className="text-white font-semibold">${Number(profile.savingsGoal).toLocaleString()}</p>
          </div>
          <div>
            <p className="text-slate-400 text-sm">Risk Appetite</p>
            <p className="text-white font-semibold capitalize">{profile.riskAppetite}</p>
          </div>
          <div>
            <p className="text-slate-400 text-sm">Experience Level</p>
            <p className="text-white font-semibold capitalize">{profile.investmentExperience}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        {features.map((feature, idx) => {
          const Icon = feature.icon
          return (
            <Card key={idx} className="p-4 border-slate-700 bg-slate-800/50">
              <div className="flex items-start gap-4">
                <Icon className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-white">{feature.title}</h4>
                  <p className="text-slate-400 text-sm">{feature.description}</p>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
