"use client"

import { Card } from "@/components/ui/card"
import { TrendingDown, Lock, Zap, Bell } from "lucide-react"

interface AlertItem {
  id: string
  type: "fraud" | "spending" | "goal" | "investment"
  severity: "high" | "medium" | "low"
  title: string
  message: string
  timestamp: string
  icon: any
}

interface AlertsNotificationsProps {
  onAlertClick?: (id: string) => void
}

export function AlertsNotifications({ onAlertClick }: AlertsNotificationsProps) {
  const alerts: AlertItem[] = [
    {
      id: "1",
      type: "fraud",
      severity: "high",
      title: "Suspicious Transaction Detected",
      message: "Unusual purchase at 2:30 AM. ₹450 at Electronics Store. Review transaction?",
      timestamp: "5 minutes ago",
      icon: Lock,
    },
    {
      id: "2",
      type: "spending",
      severity: "medium",
      title: "Spending Alert",
      message: "You've spent ₹180 on shopping this week. Target is ₹150.",
      timestamp: "2 hours ago",
      icon: TrendingDown,
    },
    {
      id: "3",
      type: "goal",
      severity: "low",
      title: "Goal Progress",
      message: "You're on track to reach your savings goal. Keep up the momentum!",
      timestamp: "1 day ago",
      icon: Zap,
    },
    {
      id: "4",
      type: "investment",
      severity: "medium",
      title: "Portfolio Rebalancing",
      message: "Your portfolio is getting imbalanced. Consider rebalancing allocations.",
      timestamp: "2 days ago",
      icon: TrendingDown,
    },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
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

  const getSeverityBadgeColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-600 text-white"
      case "medium":
        return "bg-yellow-600 text-white"
      case "low":
        return "bg-blue-600 text-white"
      default:
        return "bg-slate-600 text-white"
    }
  }

  return (
    <Card className="p-6 border-blue-500/20">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-blue-400" />
          <h3 className="text-2xl font-bold">Alerts & Notifications</h3>
        </div>
        <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full">
          {alerts.filter((a) => a.severity === "high").length} Critical
        </span>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => {
          const Icon = alert.icon
          return (
            <div
              key={alert.id}
              className={`p-4 rounded-lg border ${getSeverityColor(alert.severity)} cursor-pointer hover:opacity-80 transition`}
              onClick={() => onAlertClick?.(alert.id)}
            >
              <div className="flex items-start gap-4">
                <Icon className="w-5 h-5 mt-1 flex-shrink-0" />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-white">{alert.title}</h4>
                    <span className={`text-xs font-bold px-2 py-1 rounded ${getSeverityBadgeColor(alert.severity)}`}>
                      {alert.severity.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 mb-2">{alert.message}</p>
                  <p className="text-xs text-slate-500">{alert.timestamp}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-6 p-4 bg-slate-700/30 rounded-lg text-center">
        <p className="text-sm text-slate-400">
          You have{" "}
          <span className="text-white font-semibold">
            {alerts.filter((a) => a.severity === "high").length} high-priority
          </span>{" "}
          alerts. Review them to protect your finances.
        </p>
      </div>
    </Card>
  )
}
