"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { TrendingUp, Target, Zap } from "lucide-react"

interface Portfolio {
  ticker: string
  company: string
  shares: number
  currentPrice: number
  invested: number
  currentValue: number
  gain: number
  gainPercent: number
  riskLevel: string
}

interface SIPPlan {
  goal: string
  monthlyAmount: number
  duration: string
  expectedReturn: number
  riskLevel: string
}

export function InvestmentMentor() {
  const portfolio: Portfolio[] = [
    {
      ticker: "AAPL",
      company: "Apple Inc.",
      shares: 5,
      currentPrice: 180.5,
      invested: 850,
      currentValue: 902.5,
      gain: 52.5,
      gainPercent: 6.2,
      riskLevel: "Moderate",
    },
    {
      ticker: "MSFT",
      company: "Microsoft",
      shares: 3,
      currentPrice: 420,
      invested: 1200,
      currentValue: 1260,
      gain: 60,
      gainPercent: 5,
      riskLevel: "Moderate",
    },
    {
      ticker: "GOOGL",
      company: "Google",
      shares: 2,
      currentPrice: 150,
      invested: 280,
      currentValue: 300,
      gain: 20,
      gainPercent: 7.1,
      riskLevel: "Moderate",
    },
    {
      ticker: "TSLA",
      company: "Tesla",
      shares: 2,
      currentPrice: 250,
      invested: 450,
      currentValue: 500,
      gain: 50,
      gainPercent: 11.1,
      riskLevel: "High",
    },
  ]

  const sipPlans: SIPPlan[] = [
    {
      goal: "Retirement (20 years)",
      monthlyAmount: 500,
      duration: "20 years",
      expectedReturn: 280000,
      riskLevel: "Balanced",
    },
    {
      goal: "Home Purchase (5 years)",
      monthlyAmount: 800,
      duration: "5 years",
      expectedReturn: 52000,
      riskLevel: "Conservative",
    },
    {
      goal: "Emergency Fund (1 year)",
      monthlyAmount: 1000,
      duration: "1 year",
      expectedReturn: 12500,
      riskLevel: "Safe",
    },
  ]

  const performanceData = [
    { month: "Jan", portfolio: 10000, invested: 5000, gain: 5000 },
    { month: "Feb", portfolio: 10500, invested: 5500, gain: 5000 },
    { month: "Mar", portfolio: 11200, invested: 6000, gain: 5200 },
    { month: "Apr", portfolio: 11800, invested: 6500, gain: 5300 },
    { month: "May", portfolio: 12400, invested: 7000, gain: 5400 },
    { month: "Jun", portfolio: 13100, invested: 7500, gain: 5600 },
  ]

  const totalInvested = portfolio.reduce((sum, p) => sum + p.invested, 0)
  const totalValue = portfolio.reduce((sum, p) => sum + p.currentValue, 0)
  const totalGain = portfolio.reduce((sum, p) => sum + p.gain, 0)
  const totalGainPercent = ((totalGain / totalInvested) * 100).toFixed(2)

  return (
    <div className="space-y-6">
      {/* Portfolio Summary */}
      <Card className="p-6 border-green-500/20 bg-gradient-to-r from-green-600/10 to-emerald-600/10">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">Investment Portfolio</h3>
            <p className="text-slate-400">AI-powered portfolio management and optimization</p>
          </div>
          <TrendingUp className="w-8 h-8 text-green-400" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-slate-800/50 rounded-lg p-4">
            <p className="text-slate-400 text-sm mb-1">Total Invested</p>
            <p className="text-2xl font-bold text-white">${totalInvested.toLocaleString()}</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4">
            <p className="text-slate-400 text-sm mb-1">Current Value</p>
            <p className="text-2xl font-bold text-white">${totalValue.toLocaleString()}</p>
          </div>
          <div className="bg-green-500/20 rounded-lg p-4">
            <p className="text-slate-400 text-sm mb-1">Total Gain</p>
            <p className="text-2xl font-bold text-green-400">${totalGain.toLocaleString()}</p>
          </div>
          <div className="bg-green-500/20 rounded-lg p-4">
            <p className="text-slate-400 text-sm mb-1">Return %</p>
            <p className="text-2xl font-bold text-green-400">{totalGainPercent}%</p>
          </div>
        </div>
      </Card>

      {/* Performance Chart */}
      <Card className="p-6 border-green-500/20">
        <h3 className="text-xl font-bold mb-4">Portfolio Performance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={performanceData}>
            <defs>
              <linearGradient id="colorPortfolio" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #334155" }} />
            <Area type="monotone" dataKey="portfolio" stroke="#10b981" fillOpacity={1} fill="url(#colorPortfolio)" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      {/* Holdings */}
      <Card className="p-6 border-green-500/20">
        <h3 className="text-xl font-bold mb-4">Current Holdings</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-2 text-slate-400">Company</th>
                <th className="text-left py-3 px-2 text-slate-400">Shares</th>
                <th className="text-right py-3 px-2 text-slate-400">Price</th>
                <th className="text-right py-3 px-2 text-slate-400">Value</th>
                <th className="text-right py-3 px-2 text-slate-400">Gain</th>
                <th className="text-right py-3 px-2 text-slate-400">Return %</th>
              </tr>
            </thead>
            <tbody>
              {portfolio.map((stock, idx) => (
                <tr key={idx} className="border-b border-slate-800 hover:bg-slate-800/30">
                  <td className="py-3 px-2">
                    <div>
                      <p className="font-semibold text-white">{stock.ticker}</p>
                      <p className="text-xs text-slate-400">{stock.company}</p>
                    </div>
                  </td>
                  <td className="py-3 px-2 text-white">{stock.shares}</td>
                  <td className="py-3 px-2 text-right text-white">${stock.currentPrice.toFixed(2)}</td>
                  <td className="py-3 px-2 text-right text-white">${stock.currentValue.toLocaleString()}</td>
                  <td className="py-3 px-2 text-right">
                    <span className="text-green-400 font-semibold">${stock.gain.toLocaleString()}</span>
                  </td>
                  <td className="py-3 px-2 text-right">
                    <span className="text-green-400 font-semibold">{stock.gainPercent.toFixed(1)}%</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* SIP Plans */}
      <Card className="p-6 border-green-500/20">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-green-400" />
          Systematic Investment Plans (SIPs)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {sipPlans.map((plan, idx) => (
            <div
              key={idx}
              className="p-4 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-green-500/50 transition"
            >
              <h4 className="font-semibold text-white mb-3">{plan.goal}</h4>
              <div className="space-y-2 mb-4 text-sm text-slate-300">
                <div className="flex justify-between">
                  <span>Monthly:</span>
                  <span className="text-white font-semibold">${plan.monthlyAmount}</span>
                </div>
                <div className="flex justify-between">
                  <span>Duration:</span>
                  <span className="text-white font-semibold">{plan.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span>Expected Value:</span>
                  <span className="text-green-400 font-semibold">${plan.expectedReturn.toLocaleString()}</span>
                </div>
              </div>
              <Badge className="bg-blue-600 text-white text-xs mb-4">{plan.riskLevel}</Badge>
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white text-sm">Start SIP</Button>
            </div>
          ))}
        </div>
      </Card>

      {/* AI Recommendations */}
      <Card className="p-6 border-green-500/20">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-yellow-400" />
          AI Investment Recommendations
        </h3>
        <div className="space-y-3">
          <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <p className="font-semibold text-blue-300 mb-1">Portfolio Rebalancing Suggested</p>
            <p className="text-sm text-slate-300">
              Your TSLA position (11.1% return) is now overweight. Consider taking profits and rebalancing to maintain
              70/30 stock/bond mix.
            </p>
          </div>
          <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
            <p className="font-semibold text-green-300 mb-1">Dollar-Cost Averaging Opportunity</p>
            <p className="text-sm text-slate-300">
              Market volatility index shows moderate dips. Starting a SIP for your home purchase goal now could maximize
              long-term returns.
            </p>
          </div>
          <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
            <p className="font-semibold text-yellow-300 mb-1">Tax-Loss Harvesting Available</p>
            <p className="text-sm text-slate-300">
              Review your portfolio for positions with losses to offset gains and reduce tax liability before year-end.
            </p>
          </div>
        </div>
      </Card>

      {/* Risk Assessment */}
      <Card className="p-6 border-green-500/20">
        <h3 className="text-xl font-bold mb-4">Risk Assessment & Profile</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-800/50 rounded-lg p-4">
            <p className="text-slate-400 text-sm mb-2">Your Risk Profile</p>
            <p className="text-xl font-bold text-white mb-3">Moderate</p>
            <p className="text-xs text-slate-400">Based on your income, savings, and investment history</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4">
            <p className="text-slate-400 text-sm mb-2">Portfolio Volatility</p>
            <p className="text-xl font-bold text-white mb-3">8.2%</p>
            <p className="text-xs text-slate-400">Standard deviation of returns over 6 months</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4">
            <p className="text-slate-400 text-sm mb-2">Sharpe Ratio</p>
            <p className="text-xl font-bold text-white mb-3">1.45</p>
            <p className="text-xs text-slate-400">Risk-adjusted return metric (Higher is better)</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
