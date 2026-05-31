"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, Lightbulb } from "lucide-react"

interface PersonalityProfile {
  type: string
  traits: string[]
  spendingPattern: string
  riskLevel: string
  emotionalTriggers: string[]
  recommendations: string[]
}

export function SpendingPersonality() {
  const profile: PersonalityProfile = {
    type: "Balanced Planner",
    traits: ["Budget-conscious", "Goal-oriented", "Occasional impulsive", "Investment-minded"],
    spendingPattern: "68% essential, 22% discretionary, 10% savings",
    riskLevel: "Moderate to Conservative",
    emotionalTriggers: ["Stress (shopping therapy)", "Social influence", "Limited-time deals"],
    recommendations: [
      "Set spending alerts for discretionary categories",
      "Practice 24-hour rule before purchases over $100",
      "Automate savings to reduce temptation",
    ],
  }

  return (
    <Card className="p-6 border-blue-500/20 bg-gradient-to-br from-slate-800 to-slate-900">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-white mb-2">Spending Personality</h3>
          <p className="text-slate-400 text-sm">Your financial behavioral profile</p>
        </div>
        <Badge className="bg-blue-600 text-white text-base px-3 py-1">{profile.type}</Badge>
      </div>

      {/* Personality Traits */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-slate-300 mb-3">Key Traits</h4>
        <div className="flex flex-wrap gap-2">
          {profile.traits.map((trait, idx) => (
            <Badge key={idx} className="bg-slate-700 text-slate-200 hover:bg-slate-600">
              {trait}
            </Badge>
          ))}
        </div>
      </div>

      {/* Spending Pattern */}
      <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-slate-700/30 rounded-lg">
        {[
          { label: "Essential", value: "68%", color: "bg-green-500" },
          { label: "Discretionary", value: "22%", color: "bg-yellow-500" },
          { label: "Savings", value: "10%", color: "bg-blue-500" },
        ].map((item, idx) => (
          <div key={idx} className="text-center">
            <div className={`w-full h-1 ${item.color} rounded-full mb-2`}></div>
            <p className="text-xs text-slate-400">{item.label}</p>
            <p className="text-lg font-bold text-white">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Risk Assessment */}
      <div className="mb-6 p-4 bg-slate-700/30 rounded-lg">
        <p className="text-sm font-semibold text-slate-300 mb-1">Risk Profile</p>
        <p className="text-white">{profile.riskLevel}</p>
      </div>

      {/* Emotional Triggers */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-yellow-400" />
          Emotional Spending Triggers
        </h4>
        <ul className="space-y-2">
          {profile.emotionalTriggers.map((trigger, idx) => (
            <li key={idx} className="text-sm text-slate-400">
              • {trigger}
            </li>
          ))}
        </ul>
      </div>

      {/* AI Recommendations */}
      <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
        <h4 className="text-sm font-semibold text-blue-300 mb-3 flex items-center gap-2">
          <Lightbulb className="w-4 h-4" />
          AI Recommendations
        </h4>
        <ul className="space-y-2">
          {profile.recommendations.map((rec, idx) => (
            <li key={idx} className="text-sm text-slate-300">
              • {rec}
            </li>
          ))}
        </ul>
      </div>
    </Card>
  )
}
