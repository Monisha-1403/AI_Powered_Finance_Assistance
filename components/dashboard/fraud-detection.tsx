"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Lock, AlertTriangle, CheckCircle, Shield, Eye, LinkIcon } from "lucide-react"

interface FraudAlert {
  id: string
  type: "transaction" | "phishing" | "anomaly" | "scam"
  severity: "critical" | "high" | "medium" | "low"
  title: string
  description: string
  details: string
  timestamp: string
  action: string
  riskScore: number
}

export function FraudDetection() {
  const alerts: FraudAlert[] = [
    {
      id: "1",
      type: "transaction",
      severity: "critical",
      title: "High-Risk Transaction",
      description: "Transaction amount is 5x your daily average. Unusual location detected.",
      details: "$2,450 purchase at Electronics Store, Las Vegas. Your usual location is New York.",
      timestamp: "2 minutes ago",
      action: "Verify Transaction",
      riskScore: 92,
    },
    {
      id: "2",
      type: "phishing",
      severity: "high",
      title: "Suspicious Email Detected",
      description: "Email appears to be phishing attempt impersonating your bank.",
      details: 'Email from "support@bankofamerica-secure.com" requesting credentials. Not verified.',
      timestamp: "15 minutes ago",
      action: "Report as Phishing",
      riskScore: 88,
    },
    {
      id: "3",
      type: "anomaly",
      severity: "medium",
      title: "Spending Pattern Anomaly",
      description: "Your spending pattern has deviated significantly from normal.",
      details: "120% increase in shopping category. Typically $320, spent $704 in last 2 hours.",
      timestamp: "1 hour ago",
      action: "Review Transactions",
      riskScore: 65,
    },
    {
      id: "4",
      type: "scam",
      severity: "high",
      title: "Suspected Investment Scam",
      description: "Link in received message matches known investment scam patterns.",
      details: 'SMS offering "guaranteed 50% returns". Flagged as blacklisted domain.',
      timestamp: "3 hours ago",
      action: "Block & Report",
      riskScore: 85,
    },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-500/10 border-red-500/20"
      case "high":
        return "bg-orange-500/10 border-orange-500/20"
      case "medium":
        return "bg-yellow-500/10 border-yellow-500/20"
      case "low":
        return "bg-blue-500/10 border-blue-500/20"
      default:
        return "bg-slate-500/10 border-slate-500/20"
    }
  }

  const getSeverityIcon = (type: string) => {
    switch (type) {
      case "transaction":
        return Shield
      case "phishing":
        return Eye
      case "scam":
        return LinkIcon
      default:
        return AlertTriangle
    }
  }

  const getSeverityTextColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "text-red-400"
      case "high":
        return "text-orange-400"
      case "medium":
        return "text-yellow-400"
      case "low":
        return "text-blue-400"
      default:
        return "text-slate-400"
    }
  }

  return (
    <div className="space-y-6">
      {/* Fraud Detection Header */}
      <Card className="p-6 border-red-500/20 bg-gradient-to-r from-red-600/10 to-orange-600/10">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">Fraud & Scam Detection</h3>
            <p className="text-slate-400">Real-time anomaly detection and threat identification</p>
          </div>
          <Lock className="w-8 h-8 text-red-400" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-slate-800/50 rounded-lg p-4">
            <p className="text-slate-400 text-sm mb-1">Active Alerts</p>
            <p className="text-2xl font-bold text-white">{alerts.length}</p>
          </div>
          <div className="bg-red-500/20 rounded-lg p-4">
            <p className="text-slate-400 text-sm mb-1">Critical Threats</p>
            <p className="text-2xl font-bold text-red-400">{alerts.filter((a) => a.severity === "critical").length}</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4">
            <p className="text-slate-400 text-sm mb-1">Account Health</p>
            <p className="text-2xl font-bold text-green-400">Secure</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4">
            <p className="text-slate-400 text-sm mb-1">Detection Rate</p>
            <p className="text-2xl font-bold text-white">99.8%</p>
          </div>
        </div>
      </Card>

      {/* Active Fraud Alerts */}
      <Card className="p-6 border-red-500/20">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-red-400" />
          Active Fraud Alerts
        </h3>

        <div className="space-y-4">
          {alerts.map((alert) => {
            const Icon = getSeverityIcon(alert.type)
            return (
              <div key={alert.id} className={`p-4 rounded-lg border ${getSeverityColor(alert.severity)}`}>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <Icon className={`w-6 h-6 ${getSeverityTextColor(alert.severity)}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-white">{alert.title}</h4>
                        <p className="text-sm text-slate-400 mt-1">{alert.description}</p>
                      </div>
                      <Badge className={`${getSeverityTextColor(alert.severity)} border-0 bg-slate-700`}>
                        {alert.severity.toUpperCase()}
                      </Badge>
                    </div>

                    <div className="bg-slate-800/50 rounded p-2 mb-3 text-xs text-slate-300">{alert.details}</div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500">{alert.timestamp}</span>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <span className="text-xs text-slate-400">Risk:</span>
                          <div className="w-16 h-1.5 bg-slate-700 rounded-full relative">
                            <div
                              className={`h-1.5 rounded-full ${
                                alert.riskScore >= 80
                                  ? "bg-red-500"
                                  : alert.riskScore >= 60
                                    ? "bg-orange-500"
                                    : "bg-yellow-500"
                              }`}
                              style={{ width: `${alert.riskScore}%` }}
                            ></div>
                          </div>
                          <span className="text-xs font-semibold text-white">{alert.riskScore}%</span>
                        </div>
                        <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded font-semibold">
                          {alert.action}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Phishing Detection */}
      <Card className="p-6 border-orange-500/20">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Eye className="w-5 h-5 text-orange-400" />
          Phishing & Scam Detection
        </h3>

        <div className="space-y-3">
          <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
            <h4 className="font-semibold text-white mb-2">Email Security</h4>
            <ul className="space-y-1 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                SPF/DKIM verification enabled
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                Phishing link detection active
              </li>
              <li className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-yellow-400" />4 suspicious emails quarantined this month
              </li>
            </ul>
          </div>

          <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
            <h4 className="font-semibold text-white mb-2">SMS/Messaging Security</h4>
            <ul className="space-y-1 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                SMS scam detection enabled
              </li>
              <li className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-yellow-400" />3 scam messages detected & blocked
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                Shortened URL analysis active
              </li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Security Settings */}
      <Card className="p-6 border-blue-500/20">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-blue-400" />
          Security Settings
        </h3>

        <div className="space-y-3">
          {[
            { label: "Two-Factor Authentication", status: "Enabled", enabled: true },
            { label: "Biometric Login", status: "Enabled", enabled: true },
            { label: "Transaction Verification", status: "Enabled", enabled: true },
            { label: "Device Trust Management", status: "Configure", enabled: false },
            { label: "Login Alerts", status: "Enabled", enabled: true },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg">
              <span className="text-white font-medium">{item.label}</span>
              <Badge className={item.enabled ? "bg-green-600 text-white" : "bg-yellow-600 text-white"}>
                {item.status}
              </Badge>
            </div>
          ))}
        </div>
      </Card>

      {/* Threat Intelligence */}
      <Card className="p-6 border-purple-500/20">
        <h3 className="text-xl font-bold mb-4">Threat Intelligence Feed</h3>
        <div className="space-y-2 text-sm text-slate-300">
          <p>Your account is being monitored against:</p>
          <ul className="space-y-1 ml-4">
            <li>• Dark web credential leaks (6.2B records monitored)</li>
            <li>• Known phishing domains database (2.5M+ domains)</li>
            <li>• Credit card fraud patterns (Real-time detection)</li>
            <li>• Identity theft indicators (Behavioral analysis)</li>
            <li>• Account takeover attempts (Machine learning)</li>
          </ul>
          <p className="mt-3 text-xs text-slate-500">Last updated: 5 minutes ago</p>
        </div>
      </Card>
    </div>
  )
}
