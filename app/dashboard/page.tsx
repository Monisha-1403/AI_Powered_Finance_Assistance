"use client"

import { useState } from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { ExpenseTracker } from "@/components/dashboard/expense-tracker"
import { NewsSection } from "@/components/dashboard/news-section"
import { ChatBot } from "@/components/dashboard/chatbot"
import { FinancialHealthScore } from "@/components/dashboard/financial-health-score"
import { SpendingPersonality } from "@/components/dashboard/spending-personality"
import { AlertsNotifications } from "@/components/dashboard/alerts-notifications"
import { ExpenseIntelligence } from "@/components/dashboard/expense-intelligence"
import { SmartBudgetGenerator } from "@/components/dashboard/smart-budget-generator"
import { InvestmentMentor } from "@/components/dashboard/investment-mentor"
import { GoalsTracker } from "@/components/dashboard/goals-tracker"
import { FraudDetection } from "@/components/dashboard/fraud-detection"
import { UserProfileSettings } from "@/components/dashboard/user-profile-settings"
import { AlertModal } from "@/components/dashboard/alert-modal"

type ActiveView = "overview" | "expenses" | "investments" | "news" | "chat" | "budget" | "goals" | "fraud" | "settings"

export default function DashboardPage() {
  const [activeView, setActiveView] = useState<ActiveView>("overview")
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null)
  const [userName] = useState("Alex Johnson")

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activeView={activeView} setActiveView={setActiveView} userName={userName} />

      <main className="flex-1 overflow-auto">
        <div className="p-6 md:p-8">
          {activeView === "overview" && (
            <AdvancedOverviewSection
              userName={userName}
              setActiveView={setActiveView}
              setSelectedAlert={setSelectedAlert}
            />
          )}
          {activeView === "expenses" && <ExpenseViewWithIntelligence />}
          {activeView === "investments" && <InvestmentViewWithMentor />}
          {activeView === "news" && <NewsSection />}
          {activeView === "chat" && <ChatBot />}
          {activeView === "budget" && <SmartBudgetGenerator />}
          {activeView === "goals" && <GoalsTracker />}
          {activeView === "fraud" && <FraudDetectionView />}
          {activeView === "settings" && <UserProfileSettings />}
        </div>
      </main>

      {selectedAlert && <AlertModal alertId={selectedAlert} onClose={() => setSelectedAlert(null)} />}
    </div>
  )
}

// ... existing sections ...
function AdvancedOverviewSection({
  userName,
  setActiveView,
  setSelectedAlert,
}: {
  userName: string
  setActiveView: (view: any) => void
  setSelectedAlert: (id: string | null) => void
}) {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          Welcome, <span className="text-blue-600">{userName}</span>
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">Master the money, design your future</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: "Total Balance", value: "₹12,450.50", change: "+5.2%", color: "text-green-600" },
          { label: "Monthly Expenses", value: "₹2,840.00", change: "+12.3%", color: "text-red-600" },
          { label: "Investments", value: "₹45,320.00", change: "+8.7%", color: "text-green-600" },
          {
            label: "AI Insights",
            value: "Ready",
            change: "3 new",
            color: "text-blue-600",
            onClick: () => setActiveView("fraud"),
          },
        ].map((stat, idx) => (
          <div
            key={idx}
            className={`bg-card border border-border rounded-lg p-6 ${stat.onClick ? "cursor-pointer hover:border-blue-500/50 transition" : ""}`}
            onClick={stat.onClick}
          >
            <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className={`text-sm mt-2 ${stat.color}`}>{stat.change}</p>
          </div>
        ))}
      </div>

      <div className="mb-8">
        <FinancialHealthScore />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <SpendingPersonality />
        <AlertsNotifications onAlertClick={setSelectedAlert} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {["Payment to Netflix", "Salary Deposit", "Investment in AAPL", "Grocery Shopping"].map((activity, idx) => (
              <div key={idx} className="flex items-center justify-between pb-4 border-b border-border last:border-0">
                <span className="text-sm">{activity}</span>
                <span className="text-sm font-medium text-muted-foreground">Today</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-4">Quick Stats</h2>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Spending Rate</span>
              <span className="font-medium">68%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Savings Rate</span>
              <span className="font-medium">32%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Investment Returns</span>
              <span className="font-medium text-green-600">+₹2,450</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ExpenseViewWithIntelligence() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Expense Management</h1>
      <div className="mb-8">
        <ExpenseTracker />
      </div>
      <div>
        <ExpenseIntelligence />
      </div>
    </div>
  )
}

function InvestmentViewWithMentor() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Investment Management</h1>
      <div className="mb-8">
        <InvestmentMentor />
      </div>
      <div className="mt-8">
        <GoalsTracker />
      </div>
    </div>
  )
}

function FraudDetectionView() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Security & Fraud Detection</h1>
      <FraudDetection />
    </div>
  )
}
