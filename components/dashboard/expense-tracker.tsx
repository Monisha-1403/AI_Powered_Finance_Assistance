"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Upload, Download } from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import jsPDF from "jspdf"

interface Transaction {
  id: string
  name: string
  amount: number
  category: string
  date: string
  paymentMethod: string
  type: "expense" | "investment"
}

export function ExpenseTracker() {
  const [period, setPeriod] = useState<"daily" | "monthly" | "yearly">("monthly")
  const [showAddForm, setShowAddForm] = useState(false)
  const [showReceiptUpload, setShowReceiptUpload] = useState(false)
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: "1",
      name: "Grocery Store",
      amount: 45.5,
      category: "Food",
      date: "2024-01-15",
      paymentMethod: "card",
      type: "expense",
    },
    {
      id: "2",
      name: "Netflix",
      amount: 15.99,
      category: "Entertainment",
      date: "2024-01-14",
      paymentMethod: "card",
      type: "expense",
    },
    {
      id: "3",
      name: "Gas Station",
      amount: 62.3,
      category: "Transportation",
      date: "2024-01-13",
      paymentMethod: "card",
      type: "expense",
    },
    {
      id: "4",
      name: "Restaurant",
      amount: 85.0,
      category: "Food",
      date: "2024-01-12",
      paymentMethod: "upi",
      type: "expense",
    },
    {
      id: "5",
      name: "Movie Tickets",
      amount: 28.5,
      category: "Entertainment",
      date: "2024-01-11",
      paymentMethod: "cash",
      type: "expense",
    },
    {
      id: "6",
      name: "Apple Stock",
      amount: 500,
      category: "Investment",
      date: "2024-01-10",
      paymentMethod: "card",
      type: "investment",
    },
  ])

  // Calculate data for pie chart
  const categoryTotals = transactions
    .filter((tx) => tx.type === "expense")
    .reduce(
      (acc, tx) => {
        const existing = acc.find((item) => item.name === tx.category)
        if (existing) {
          existing.value += tx.amount
        } else {
          acc.push({ name: tx.category, value: tx.amount })
        }
        return acc
      },
      [] as { name: string; value: number }[],
    )

  const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"]

  const addTransaction = (tx: Omit<Transaction, "id">) => {
    setTransactions([{ id: Date.now().toString(), ...tx }, ...transactions])
  }
const downloadExpenseReport = () => {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text("Wealth - Expense Report", 20, 20);

  doc.setFontSize(10);
  doc.text(`Period: ${period.charAt(0).toUpperCase() + period.slice(1)}`, 20, 30);

  let y = 45;
  doc.text("Expenses by Category:", 20, y);
  y += 10;

  const expenses = transactions.filter((tx) => tx.type === "expense");

  expenses.forEach((tx) => {
    // Replace & with "and" or remove it
    const cleanName = tx.name.replace(/[^a-zA-Z0-9 ., -]/g, ""); 
    doc.text(`${cleanName} - ₹${tx.amount.toFixed(2)}`, 25, y);
    y += 7;
  });

  const total = expenses.reduce((sum, tx) => sum + tx.amount, 0).toFixed(2);
  doc.text(`Total: ₹${total}`, 20, y + 5);

  doc.save(`Wealth_Expenses_${period}.pdf`);
}

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold">Expense Tracker</h1>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 bg-transparent" onClick={() => setShowReceiptUpload(true)}>
              <Upload className="w-4 h-4" />
              Scan Receipt
            </Button>
            <Button variant="outline" className="gap-2 bg-transparent" onClick={downloadExpenseReport}>
              <Download className="w-4 h-4" />
              Download Report
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 gap-2" onClick={() => setShowAddForm(true)}>
              <Plus className="w-4 h-4" />
              Add Transaction
            </Button>
          </div>
        </div>

        <div className="flex gap-2">
          {(["daily", "monthly", "yearly"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-4 py-2 rounded-lg transition ${
                period === p ? "bg-blue-600 text-white" : "bg-muted text-foreground hover:bg-muted"
              }`}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-4">{period.charAt(0).toUpperCase() + period.slice(1)} Breakdown</h2>
          <div className="h-64 flex items-center justify-center">
            {categoryTotals.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryTotals}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ₹${value.toFixed(2)}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryTotals.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `₹${(value as number).toFixed(2)}`} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted-foreground">No expenses recorded</p>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="space-y-4">
          <Card className="p-4">
            <p className="text-sm text-muted-foreground">Total {period}</p>
            <p className="text-2xl font-bold">
              ₹
              {transactions
                .filter((tx) => tx.type === "expense")
                .reduce((sum, tx) => sum + tx.amount, 0)
                .toFixed(2)}
            </p>
          </Card>

          <Card className="p-4">
            <p className="text-sm text-muted-foreground">Average Daily</p>
            <p className="text-2xl font-bold">
              ₹
              {(
                transactions.filter((tx) => tx.type === "expense").reduce((sum, tx) => sum + tx.amount, 0) / 30
              ).toFixed(2)}
            </p>
          </Card>

          <Card className="p-4">
            <p className="text-sm text-muted-foreground">Highest Category</p>
            {categoryTotals.length > 0 && (
              <>
                <p className="text-2xl font-bold">
                  {categoryTotals.reduce((max, c) => (c.value > max.value ? c : max)).name}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  ₹{categoryTotals.reduce((max, c) => (c.value > max.value ? c : max)).value.toFixed(2)}
                </p>
              </>
            )}
          </Card>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="mt-6 bg-card border border-border rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Transactions</h2>
        <div className="space-y-2">
          {transactions.slice(0, 5).map((tx) => (
            <div key={tx.id} className="flex items-center justify-between py-3 border-b border-border last:border-0">
              <div className="flex-1">
                <p className="font-medium text-sm">{tx.name}</p>
                <p className="text-xs text-muted-foreground">
                  {tx.category}
                  {tx.type === "investment" && " (Investment)"}
                </p>
              </div>
              <div className="text-right">
                <p className="font-medium text-sm">-₹{tx.amount.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground capitalize">{tx.paymentMethod}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modals */}
      {showAddForm && (
        <AddTransactionModal
          onClose={() => setShowAddForm(false)}
          onAdd={(tx) => {
            addTransaction(tx)
            setShowAddForm(false)
          }}
        />
      )}

      {showReceiptUpload && (
        <ReceiptUploadModal
          onClose={() => setShowReceiptUpload(false)}
          onAdd={(tx) => {
            addTransaction(tx)
            setShowReceiptUpload(false)
          }}
        />
      )}
    </div>
  )
}

function AddTransactionModal({
  onClose,
  onAdd,
}: {
  onClose: () => void
  onAdd: (tx: Omit<Transaction, "id">) => void
}) {
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    category: "Other",
    date: new Date().toISOString().split("T")[0],
    paymentMethod: "card",
    type: "expense" as "expense" | "investment",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onAdd({
      name: formData.name,
      amount: Number.parseFloat(formData.amount),
      category: formData.category,
      date: formData.date,
      paymentMethod: formData.paymentMethod,
      type: formData.type,
    })
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md p-8 relative">
        <h2 className="text-2xl font-bold mb-6">Add Transaction</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Grocery Store"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Amount (₹)</label>
            <input
              type="number"
              step="0.01"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="0.00"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Type</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as "expense" | "investment" })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="expense">Expense</option>
              <option value="investment">Investment</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>Food</option>
              <option>Transportation</option>
              <option>Entertainment</option>
              <option>Utilities</option>
              <option>Investment</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Date</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Payment Method</label>
            <select
              value={formData.paymentMethod}
              onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="card">Credit Card</option>
              <option value="cash">Cash</option>
              <option value="upi">UPI</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
              Add Transaction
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

function ReceiptUploadModal({
  onClose,
  onAdd,
}: {
  onClose: () => void
  onAdd: (tx: Omit<Transaction, "id">) => void
}) {
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    category: "Other",
    date: new Date().toISOString().split("T")[0],
    paymentMethod: "card",
    type: "expense" as "expense" | "investment",
  })
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string)
        setTimeout(() => {
          setFormData((prev) => ({
            ...prev,
            name: "Scanned Receipt",
            amount: "0.00",
          }))
        }, 500)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.amount) {
      alert("Please enter the receipt amount")
      return
    }
    onAdd({
      name: formData.name,
      amount: Number.parseFloat(formData.amount),
      category: formData.category,
      date: formData.date,
      paymentMethod: formData.paymentMethod,
      type: formData.type,
    })
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md p-8 relative max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-6">Scan Receipt</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Upload Receipt Image</label>
            <label className="flex items-center justify-center w-full px-4 py-6 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-muted/50 transition">
              <div className="text-center">
                <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm font-medium">Click to upload receipt</p>
                <p className="text-xs text-muted-foreground">PNG, JPG up to 10MB</p>
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                required={!uploadedImage}
              />
            </label>
          </div>

          {uploadedImage && (
            <div className="mt-4">
              <p className="text-sm font-medium mb-2">Receipt Preview</p>
              <img
                src={uploadedImage || "/placeholder.svg"}
                alt="Receipt"
                className="w-full h-40 object-cover rounded-lg border border-border"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Store/Merchant Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Grocery Store"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Receipt Amount (₹)</label>
            <input
              type="number"
              step="0.01"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="0.00"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>Food</option>
              <option>Transportation</option>
              <option>Entertainment</option>
              <option>Utilities</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Date of Purchase</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Payment Method</label>
            <select
              value={formData.paymentMethod}
              onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="card">Credit Card</option>
              <option value="cash">Cash</option>
              <option value="upi">UPI</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
              Save from Receipt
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
