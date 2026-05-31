"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Send } from "lucide-react"

interface Message {
  id: string
  text: string
  sender: "user" | "ai"
  timestamp: Date
}

export function ChatBot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm your AI financial assistant. Ask me about your finances, investments, or market insights!",
      sender: "ai",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const suggestedQuestions = [
    "What is my daily expense summary?",
    "Show me monthly expense analysis",
    "What's my yearly spending trend?",
    "Which stocks are in my portfolio?",
    "What stocks should I invest in?",
    "How should I allocate my budget?",
  ]

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: generateAIResponse(inputValue),
        sender: "ai",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiMessage])
      setIsLoading(false)
    }, 800)
  }

  const handleSuggestedQuestion = (question: string) => {
    setInputValue(question)
  }

  return (
    <div className="h-[calc(100vh-150px)] flex flex-col">
      <h1 className="text-3xl font-bold mb-6">Financial AI Assistant</h1>

      <div className="flex-1 overflow-y-auto mb-6 space-y-4 p-4 bg-muted/20 rounded-lg">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-xs px-4 py-3 rounded-lg ${
                message.sender === "user" ? "bg-blue-600 text-white" : "bg-card border border-border text-foreground"
              }`}
            >
              <p className="text-sm">{message.text}</p>
              <p className={`text-xs mt-1 ${message.sender === "user" ? "text-blue-100" : "text-muted-foreground"}`}>
                {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-card border border-border rounded-lg px-4 py-3">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-100" />
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-200" />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {messages.length === 1 && (
        <div className="mb-6 p-4 bg-muted/30 rounded-lg">
          <p className="text-sm font-medium mb-3">Suggested Questions:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {suggestedQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSuggestedQuestion(q)}
                className="text-left p-2 rounded border border-border hover:bg-muted/50 transition text-sm"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      <form onSubmit={handleSendMessage} className="flex gap-3">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask me about your finances, investments, or market insights..."
          className="flex-1 px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={isLoading}
        />
        <Button
          type="submit"
          disabled={isLoading || !inputValue.trim()}
          className="bg-blue-600 hover:bg-blue-700 text-white gap-2"
        >
          <Send className="w-4 h-4" />
        </Button>
      </form>
    </div>
  )
}

function generateAIResponse(userMessage: string): string {
  const message = userMessage.toLowerCase()

  // Daily analysis
  if (message.includes("daily") && message.includes("expense")) {
    return "Based on your spending today, you spent ₹2,456 so far. Major categories: Food ₹850, Transportation ₹600, Shopping ₹400, Entertainment ₹256, Other ₹350. You're within your daily average of ₹2,500. Keep track of evening purchases!"
  }

  // Monthly analysis
  if (message.includes("monthly") && (message.includes("expense") || message.includes("analysis"))) {
    return "Your monthly spending analysis shows ₹62,450 total expenses. Breakdown: Food & Dining ₹12,800 (20%), Entertainment ₹8,450 (14%), Transportation ₹9,200 (15%), Shopping ₹11,300 (18%), Utilities ₹5,600 (9%), Healthcare ₹3,200 (5%), Other ₹11,900 (19%). You're 8% above budget. Consider reducing discretionary spending."
  }

  // Yearly analysis
  if (message.includes("yearly") && (message.includes("expense") || message.includes("spending"))) {
    return "Your annual spending totals ₹7,49,400. Q1: ₹1,82,100 | Q2: ₹1,85,600 | Q3: ₹1,88,900 | Q4: ₹1,92,800 (trending up). Annual savings rate: 28%. Investment contributions: ₹2,10,000 (28% of expenses). You're on track with your financial goals!"
  }

  // Stock portfolio
  if (message.includes("stock") && (message.includes("portfolio") || message.includes("current"))) {
    return "Your current stock portfolio: AAPL (10 shares, ₹19,000 value, +₹4,000 gain), MSFT (5 shares, ₹21,000 value, +₹10,500 gain), GOOGL (3 shares, ₹10,200 value, +₹6,000 gain), TSLA (2 shares, ₹1,900 value, +₹100 gain), AMZN (1 share, ₹3,800 value, +₹300 gain). Total portfolio: ₹55,900 (+₹20,900 / +59.2% gain)"
  }

  // Stock recommendations
  if (
    message.includes("stock") &&
    (message.includes("buy") || message.includes("should invest") || message.includes("good"))
  ) {
    return "Based on current market analysis, promising stocks to consider: 1) NVDA - Strong AI growth, 2) META - Recovery phase with 30% upside, 3) TSLA - Positive momentum, 4) MicroStrategy - Bitcoin hedge play. Always consult a financial advisor. Your risk tolerance suggests 60% stocks, 40% bonds allocation."
  }

  // Budget allocation
  if (message.includes("budget") && (message.includes("allocate") || message.includes("allocation"))) {
    return "Based on your ₹5,000 monthly income, recommended allocation: Essentials 50% (₹2,500) - Food, Utilities, Transport | Wants 30% (₹1,500) - Entertainment, Shopping | Savings 20% (₹1,000) - Emergency fund, investments. Your current allocation matches 68% of this, which is good. Recommendation: Increase savings by ₹200/month."
  }

  // Investment advice
  if (message.includes("investment")) {
    return "Your investment strategy: Current portfolio value ₹55,900 (+59.2%). Recommended diversification: 40% Large-cap stocks (AAPL, MSFT), 30% Tech/Growth (NVDA, META), 20% Emerging markets, 10% Bonds. Start ₹5,000 monthly SIP for long-term wealth. Expected annual return: 12-15%."
  }

  // Profit/performance
  if (message.includes("profit") || message.includes("gain")) {
    return "Your investment performance: Total gains ₹20,900 (59.2% return). Best performer: MSFT (+₹10,500, +100% gain). YTD returns: +14.2%. Your portfolio outperforms S&P 500 (+8.3%). Recommendation: Maintain current strategy and increase contributions to ₹7,000/month."
  }

  return "I'd be happy to help! I can provide insights on:\n• Daily/Monthly/Yearly expense analysis\n• Stock portfolio performance\n• Investment recommendations\n• Budget allocation advice\n• Financial goals tracking\n\nWhat would you like to know?"
}
