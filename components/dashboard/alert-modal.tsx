"use client"

import { Card } from "@/components/ui/card"

interface AlertModalProps {
  alertId: string
  onClose: () => void
}

export function AlertModal({ alertId, onClose }: AlertModalProps) {
  const alertArticles: Record<
    string,
    {
      title: string
      content: string
      category: string
    }
  > = {
    "1": {
      title: "Understanding Suspicious Transaction Alerts",
      category: "Fraud Prevention",
      content: `
        When our system detects unusual activity, it immediately notifies you. Here's what you should know:

        Characteristics of suspicious transactions include:
        • Purchases at unusual times (2-5 AM)
        • Locations far from your typical activity
        • Large amounts compared to your spending patterns
        • Purchases in foreign countries without travel records

        What you should do:
        1. Check if the transaction was made by you
        2. If not, contact your bank immediately
        3. Request a chargeback if necessary
        4. Monitor your account for additional fraudulent activity
        5. Consider freezing your card if multiple frauds are detected

        Prevention tips:
        • Enable transaction notifications
        • Review statements regularly
        • Use secure passwords for online banking
        • Never share your PIN or CVV
        • Monitor your credit report annually
      `,
    },
    "2": {
      title: "Managing Your Spending Alerts",
      category: "Budget Management",
      content: `
        Spending alerts help you stay within your budget. Here's how to use them effectively:

        Understanding spending categories:
        • Essential: Food, utilities, transportation
        • Discretionary: Entertainment, dining out, shopping
        • Financial: Savings, investments, debt repayment

        Tips to control overspending:
        1. Set realistic category limits based on your income
        2. Track daily spending to catch trends early
        3. Use the 50/30/20 rule:
           - 50% for needs
           - 30% for wants
           - 20% for savings and debt repayment
        4. Implement the 24-hour rule for purchases over ₹1000
        5. Automate savings transfers

        When to adjust your budget:
        • Monthly income changes
        • New financial goals
        • Seasonal spending variations
        • Life events (marriage, children, relocation)
      `,
    },
    "3": {
      title: "Celebrating Your Goal Progress",
      category: "Financial Goals",
      content: `
        You're on track to reach your savings goals! Here's how to maintain momentum:

        Goal setting best practices:
        • Set SMART goals (Specific, Measurable, Achievable, Relevant, Time-bound)
        • Break long-term goals into smaller milestones
        • Review progress monthly
        • Celebrate small wins
        • Adjust goals as circumstances change

        Types of financial goals:
        1. Short-term (0-1 year): Emergency fund, vacation fund
        2. Mid-term (1-5 years): Car purchase, home down payment
        3. Long-term (5+ years): Retirement, children's education

        Motivation strategies:
        • Visualize achieving your goal
        • Track progress visually (charts, percentages)
        • Share goals with an accountability partner
        • Reward yourself at milestones
        • Review how reaching goals improves your life

        Keep pushing forward and stay committed to your financial dreams!
      `,
    },
    "4": {
      title: "Portfolio Rebalancing Guide",
      category: "Investment Management",
      content: `
        Regular rebalancing is crucial for maintaining your investment strategy. Here's what you need to know:

        Why rebalancing matters:
        • Maintains your target asset allocation
        • Controls risk exposure
        • Follows the "buy low, sell high" principle
        • Prevents concentration in single stocks
        • Aligns with your risk tolerance

        When to rebalance:
        • Quarterly or semi-annually
        • After major market movements
        • When allocations drift 5-10% from target
        • After significant life changes
        • Before major purchases or expenses

        Rebalancing strategies:
        1. Tactical rebalancing: Manual adjustments based on market conditions
        2. Strategic rebalancing: Fixed schedule regardless of conditions
        3. Threshold-based: Rebalance when allocation drifts beyond limits

        Example rebalancing:
        If your target is 60% stocks, 40% bonds:
        • Stocks at 65% (overweighted) → Sell some stocks
        • Bonds at 35% (underweighted) → Buy bonds
        • New allocation: 60% stocks, 40% bonds

        Tax considerations:
        • Realize capital gains/losses strategically
        • Use new contributions to rebalance when possible
        • Consider tax-deferred accounts for rebalancing
      `,
    },
  }

  const article = alertArticles[alertId] || {
    title: "Alert Details",
    category: "General",
    content: "No article available for this alert.",
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <Card className="w-full max-w-2xl p-8 relative my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground text-2xl"
        >
          ✕
        </button>

        <div className="mb-4">
          <span className="text-xs font-semibold text-blue-600 bg-blue-100 dark:bg-blue-900/30 px-3 py-1 rounded-full">
            {article.category}
          </span>
        </div>

        <h2 className="text-3xl font-bold mb-6">{article.title}</h2>

        <div className="prose dark:prose-invert max-w-none">
          <div className="text-foreground whitespace-pre-line leading-relaxed">{article.content}</div>
        </div>

        <div className="mt-8 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
          <p className="text-sm text-foreground">
            Need more help? Contact our support team or explore the Wealth knowledge base for additional resources.
          </p>
        </div>
      </Card>
    </div>
  )
}
