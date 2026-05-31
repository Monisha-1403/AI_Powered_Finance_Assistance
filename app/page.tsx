"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BarChart3, TrendingUp, PieChart, MessageSquare, Sun, Moon } from "lucide-react"
import { useTheme } from "@/hooks/use-theme"
import { useAuth } from "@/hooks/use-auth"

export default function LandingPage() {
  const { isDark, toggleTheme } = useTheme()
  const { isAuthenticated } = useAuth()
  const [showDemoModal, setShowDemoModal] = useState(false)

  useEffect(() => {
    if (isAuthenticated) {
      window.location.href = "/dashboard"
    }
  }, [isAuthenticated])

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-teal-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">Wealth</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 hover:bg-muted rounded-lg transition"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <Button variant="ghost" onClick={() => (window.location.href = "/auth")}>
              Login
            </Button>
            <Button onClick={() => (window.location.href = "/auth")} className="bg-blue-600 hover:bg-blue-700">
              Sign Up
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl sm:text-6xl font-bold mb-6 text-balance leading-tight">
              Your AI-Powered Financial Co-Pilot
            </h1>
            <p className="text-lg text-muted-foreground mb-8 text-balance">
              Wealth uses behavioral psychology and predictive AI to help you track expenses, detect fraud, predict
              spending, optimize budgets, and achieve financial goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => (window.location.href = "/auth")}
              >
                Get Started Free
              </Button>
              <Button size="lg" variant="outline" onClick={() => setShowDemoModal(true)}>
                Watch Demo
              </Button>
            </div>
          </div>

          <div className="relative h-96 bg-gradient-to-br from-blue-500/10 to-teal-600/10 rounded-2xl border border-border flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="w-24 h-24 mx-auto mb-4 text-blue-500 opacity-50" />
              <p className="text-muted-foreground">Wealth Dashboard Preview</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Powerful AI Features</h2>
          <p className="text-center text-muted-foreground mb-12 text-lg max-w-2xl mx-auto">
            Advanced features powered by behavioral psychology and machine learning
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: PieChart,
                title: "Smart Expense Tracking",
                description: "AI categorizes transactions and detects spending patterns automatically.",
              },
              {
                icon: TrendingUp,
                title: "Investment Mentorship",
                description: "Risk-based portfolio suggestions and SIP recommendations with LSTM predictions.",
              },
              {
                icon: BarChart3,
                title: "Fraud Protection",
                description: "Real-time fraud detection with anomaly analysis and scam warnings.",
              },
              {
                icon: MessageSquare,
                title: "AI Financial Advisor",
                description: "24/7 chatbot and voice assistant for financial guidance and insights.",
              },
            ].map((feature, idx) => {
              const Icon = feature.icon
              return (
                <Card
                  key={idx}
                  className="p-6 border-border hover:border-blue-500/50 transition cursor-pointer hover:-translate-y-2 duration-300"
                >
                  <Icon className="w-10 h-10 text-blue-600 mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center bg-gradient-to-r from-blue-600/10 to-teal-600/10 border border-blue-500/20 rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Master Your Finances?</h2>
          <p className="text-muted-foreground mb-8">
            Join thousands using Wealth for intelligent financial management powered by AI.
          </p>
          <Button
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white"
            onClick={() => (window.location.href = "/auth")}
          >
            Start Your Free Trial
          </Button>
        </div>
      </section>

      {showDemoModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl p-8 relative">
            <button
              onClick={() => setShowDemoModal(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-6">Wealth Platform Demo</h2>
            <div className="aspect-video bg-black rounded-lg overflow-hidden">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="Wealth Demo"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
