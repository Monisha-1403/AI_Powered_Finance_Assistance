"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, TrendingUp, TrendingDown } from "lucide-react"
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

interface Investment {
  id: string
  company: string
  symbol: string
  shares: number
  buyPrice: number
  currentPrice: number
  date: string
}

interface PerformanceData {
  date: string
  value: number
}

export function InvestmentTracker() {
  const [showAddForm, setShowAddForm] = useState(false)
  const [showSIPForm, setShowSIPForm] = useState(false)
  const [investments, setInvestments] = useState<Investment[]>([
    {
      id: "1",
      company: "Apple Inc.",
      symbol: "AAPL",
      shares: 10,
      buyPrice: 150,
      currentPrice: 190,
      date: "2023-06-15",
    },
    {
      id: "2",
      company: "Microsoft Corp.",
      symbol: "MSFT",
      shares: 5,
      buyPrice: 300,
      currentPrice: 420,
      date: "2023-07-20",
    },
    {
      id: "3",
      company: "Google LLC",
      symbol: "GOOGL",
      shares: 3,
      buyPrice: 2800,
      currentPrice: 3400,
      date: "2023-08-10",
    },
    { id: "4", company: "Tesla Inc.", symbol: "TSLA", shares: 2, buyPrice: 900, currentPrice: 950, date: "2023-09-05" },
    {
      id: "5",
      company: "Amazon.com",
      symbol: "AMZN",
      shares: 1,
      buyPrice: 3500,
      currentPrice: 3800,
      date: "2023-10-12",
    },
  ])

  // Performance data for line chart
  const performanceData: PerformanceData[] = [
    { date: "Jan", value: 40000 },
    { date: "Feb", value: 41200 },
    { date: "Mar", value: 43500 },
    { date: "Apr", value: 44800 },
    { date: "May", value: 45320 },
    { date: "Jun", value: 46800 },
    { date: "Jul", value: 47770 },
  ]

  const totalInvested = investments.reduce((sum, inv) => sum + inv.shares * inv.buyPrice, 0)
  const currentValue = investments.reduce((sum, inv) => sum + inv.shares * inv.currentPrice, 0)
  const totalProfit = currentValue - totalInvested
  const profitPercentage = ((totalProfit / totalInvested) * 100).toFixed(1)

  // Portfolio allocation data
  const allocationData = investments.map((inv) => ({
    name: inv.symbol,
    value: inv.shares * inv.currentPrice,
  }))

  const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"]

  const handleAddInvestment = (investment: Omit<Investment, "id">) => {
    setInvestments([{ id: Date.now().toString(), ...investment }, ...investments])
  }

  const handleAddSIP = (sipData: any) => {
    const newInvestment = {
      company: sipData.company,
      symbol: sipData.symbol,
      shares: sipData.monthlyAmount / sipData.currentPrice,
      buyPrice: sipData.currentPrice,
      currentPrice: sipData.currentPrice,
      date: new Date().toISOString().split("T")[0],
    }
    handleAddInvestment(newInvestment)
  }

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Investment Portfolio</h1>
          <div className="flex gap-2">
            <Button className="bg-teal-600 hover:bg-teal-700 gap-2" onClick={() => setShowSIPForm(true)}>
              <TrendingUp className="w-4 h-4" />
              Start SIP
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 gap-2" onClick={() => setShowAddForm(true)}>
              <Plus className="w-4 h-4" />
              Add Investment
            </Button>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
        <Card className="p-6">
          <p className="text-sm text-muted-foreground mb-2">Total Invested</p>
          <p className="text-3xl font-bold">₹{totalInvested.toFixed(2)}</p>
          <p className="text-xs text-muted-foreground mt-2">{investments.length} holdings</p>
        </Card>

        <Card className="p-6">
          <p className="text-sm text-muted-foreground mb-2">Current Value</p>
          <p className="text-3xl font-bold">₹{currentValue.toFixed(2)}</p>
          <p className="text-xs text-muted-foreground mt-2">Real-time pricing</p>
        </Card>

        <Card className="p-6">
          <p className="text-sm text-muted-foreground mb-2">Total Gain/Loss</p>
          <p className={`text-3xl font-bold ${totalProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
            ₹{totalProfit.toFixed(2)}
          </p>
          <p className={`text-xs mt-2 ${totalProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
            {totalProfit >= 0 ? "+" : ""}
            {profitPercentage}%
          </p>
        </Card>

        <Card className="p-6">
          <p className="text-sm text-muted-foreground mb-2">Holdings</p>
          <p className="text-3xl font-bold">{investments.length}</p>
          <p className="text-xs text-muted-foreground mt-2">Active investments</p>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Line Chart - Performance */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Portfolio Performance</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
              <XAxis dataKey="date" stroke="rgba(0,0,0,0.5)" />
              <YAxis stroke="rgba(0,0,0,0.5)" />
              <Tooltip formatter={(value) => `₹${(value as number).toFixed(2)}`} />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#3b82f6"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorValue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Pie Chart - Allocation */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Portfolio Allocation</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={allocationData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${((value / currentValue) * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {allocationData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `₹${(value as number).toFixed(2)}`} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Holdings Table */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-4">Holdings Details</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-semibold">Company</th>
                <th className="text-left py-3 px-4 text-sm font-semibold">Symbol</th>
                <th className="text-right py-3 px-4 text-sm font-semibold">Shares</th>
                <th className="text-right py-3 px-4 text-sm font-semibold">Buy Price</th>
                <th className="text-right py-3 px-4 text-sm font-semibold">Current Price</th>
                <th className="text-right py-3 px-4 text-sm font-semibold">Gain/Loss</th>
                <th className="text-right py-3 px-4 text-sm font-semibold">Return %</th>
              </tr>
            </thead>
            <tbody>
              {investments.map((inv) => {
                const gain = inv.shares * inv.currentPrice - inv.shares * inv.buyPrice
                const returnPercent = ((gain / (inv.shares * inv.buyPrice)) * 100).toFixed(1)
                const isPositive = gain >= 0

                return (
                  <tr key={inv.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition">
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-sm">{inv.company}</p>
                        <p className="text-xs text-muted-foreground">
                          Invested {new Date(inv.date).toLocaleDateString()}
                        </p>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-semibold text-blue-600">{inv.symbol}</td>
                    <td className="py-3 px-4 text-right text-sm">{inv.shares}</td>
                    <td className="py-3 px-4 text-right text-sm">₹{inv.buyPrice.toFixed(2)}</td>
                    <td className="py-3 px-4 text-right text-sm">₹{inv.currentPrice.toFixed(2)}</td>
                    <td
                      className={`py-3 px-4 text-right text-sm font-medium ${isPositive ? "text-green-600" : "text-red-600"}`}
                    >
                      {isPositive ? "+" : ""}₹{gain.toFixed(2)}
                    </td>
                    <td
                      className={`py-3 px-4 text-right text-sm font-medium flex items-center justify-end gap-1 ${isPositive ? "text-green-600" : "text-red-600"}`}
                    >
                      {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      {returnPercent}%
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {showAddForm && (
        <AddInvestmentModal
          onClose={() => setShowAddForm(false)}
          onAdd={(inv) => {
            handleAddInvestment(inv)
            setShowAddForm(false)
          }}
        />
      )}

      {showSIPForm && (
        <StartSIPModal
          onClose={() => setShowSIPForm(false)}
          onAdd={(sip) => {
            handleAddSIP(sip)
            setShowSIPForm(false)
          }}
        />
      )}
    </div>
  )
}

function AddInvestmentModal({
  onClose,
  onAdd,
}: {
  onClose: () => void
  onAdd: (inv: Omit<Investment, "id">) => void
}) {
  const [formData, setFormData] = useState({
    company: "",
    symbol: "",
    shares: "",
    buyPrice: "",
    currentPrice: "",
    date: new Date().toISOString().split("T")[0],
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onAdd({
      company: formData.company,
      symbol: formData.symbol.toUpperCase(),
      shares: Number.parseFloat(formData.shares),
      buyPrice: Number.parseFloat(formData.buyPrice),
      currentPrice: Number.parseFloat(formData.currentPrice),
      date: formData.date,
    })
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md p-8 relative">
        <h2 className="text-2xl font-bold mb-6">Add Investment</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Company Name</label>
            <input
              type="text"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Apple Inc."
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Symbol</label>
            <input
              type="text"
              value={formData.symbol}
              onChange={(e) => setFormData({ ...formData, symbol: e.target.value.toUpperCase() })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="AAPL"
              maxLength={5}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Number of Shares</label>
              <input
                type="number"
                step="0.01"
                value={formData.shares}
                onChange={(e) => setFormData({ ...formData, shares: e.target.value })}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="10"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Buy Price (₹)</label>
              <input
                type="number"
                step="0.01"
                value={formData.buyPrice}
                onChange={(e) => setFormData({ ...formData, buyPrice: e.target.value })}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="150.00"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Current Price (₹)</label>
            <input
              type="number"
              step="0.01"
              value={formData.currentPrice}
              onChange={(e) => setFormData({ ...formData, currentPrice: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="190.00"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Investment Date</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
              Add Investment
            </Button>
            <Button type="button" variant="outline" className="flex-1 bg-transparent" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </form>

        <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
          ✕
        </button>
      </Card>
    </div>
  )
}

function StartSIPModal({
  onClose,
  onAdd,
}: {
  onClose: () => void
  onAdd: (sip: any) => void
}) {
  const [formData, setFormData] = useState({
    company: "",
    symbol: "",
    monthlyAmount: "",
    currentPrice: "",
    duration: "12",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onAdd({
      company: formData.company,
      symbol: formData.symbol.toUpperCase(),
      monthlyAmount: Number.parseFloat(formData.monthlyAmount),
      currentPrice: Number.parseFloat(formData.currentPrice),
      duration: Number.parseInt(formData.duration),
    })
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md p-8 relative">
        <h2 className="text-2xl font-bold mb-6">Start Systematic Investment Plan (SIP)</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Company Name</label>
            <input
              type="text"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Apple Inc."
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Stock Symbol</label>
            <input
              type="text"
              value={formData.symbol}
              onChange={(e) => setFormData({ ...formData, symbol: e.target.value.toUpperCase() })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="AAPL"
              maxLength={5}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Current Stock Price (₹)</label>
            <input
              type="number"
              step="0.01"
              value={formData.currentPrice}
              onChange={(e) => setFormData({ ...formData, currentPrice: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="190.00"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Monthly Investment Amount (₹)</label>
            <input
              type="number"
              step="0.01"
              value={formData.monthlyAmount}
              onChange={(e) => setFormData({ ...formData, monthlyAmount: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="5000"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Duration (months)</label>
            <select
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="6">6 months</option>
              <option value="12">12 months</option>
              <option value="24">24 months</option>
              <option value="36">36 months</option>
            </select>
          </div>

          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
            <p className="text-sm text-foreground">
              <strong>Estimated Shares:</strong>{" "}
              {formData.monthlyAmount && formData.currentPrice
                ? (Number.parseFloat(formData.monthlyAmount) / Number.parseFloat(formData.currentPrice)).toFixed(2)
                : "0.00"}{" "}
              per month
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1 bg-teal-600 hover:bg-teal-700 text-white">
              Start SIP
            </Button>
            <Button type="button" variant="outline" className="flex-1 bg-transparent" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </form>

        <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
          ✕
        </button>
      </Card>
    </div>
  )
}
