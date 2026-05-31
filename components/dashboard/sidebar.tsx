"use client"

import {
  TrendingUp,
  CreditCard,
  BarChart3,
  Newspaper,
  MessageSquare,
  LogOut,
  Settings,
  Sun,
  Moon,
  Lock,
  Target,
} from "lucide-react"
import Link from "next/link"
import { useTheme } from "@/hooks/use-theme"

type ActiveView = "overview" | "expenses" | "investments" | "news" | "chat" | "budget" | "goals" | "fraud" | "settings"

interface SidebarProps {
  activeView: ActiveView
  setActiveView: (view: ActiveView) => void
  userName: string
}

export function Sidebar({ activeView, setActiveView, userName }: SidebarProps) {
  const { isDark, toggleTheme } = useTheme()

  const menuItems = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "expenses", label: "Expenses", icon: CreditCard },
    { id: "budget", label: "Budget", icon: Target },
    { id: "investments", label: "Investments", icon: TrendingUp },
    { id: "goals", label: "Goals", icon: Target },
    { id: "news", label: "Market News", icon: Newspaper },
    { id: "fraud", label: "Security", icon: Lock },
    { id: "chat", label: "AI Assistant", icon: MessageSquare },
  ] as const

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-teal-600 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg text-sidebar-foreground">Wealth</span>
        </div>
        <p className="text-xs text-sidebar-foreground/60">Master your money</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeView === item.id
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id as ActiveView)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium text-sm">{item.label}</span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border space-y-2">
        <button
          onClick={toggleTheme}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition"
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          <span className="font-medium text-sm">{isDark ? "Light Mode" : "Dark Mode"}</span>
        </button>

        <button
          onClick={() => setActiveView("settings")}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition"
        >
          <Settings className="w-5 h-5" />
          <span className="font-medium text-sm">Settings</span>
        </button>

        <Link
          href="/"
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-red-500/10 hover:text-red-600 transition"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium text-sm">Logout</span>
        </Link>
      </div>
    </aside>
  )
}
