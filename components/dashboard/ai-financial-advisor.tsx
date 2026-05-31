"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Send, Mic, MicOff, Loader, Volume2, Copy, ThumbsUp, ThumbsDown } from "lucide-react"
import { generateText } from "ai"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  timestamp: Date
  feedback?: "positive" | "negative"
}

export function AIFinancialAdvisor() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content:
        "Hello! I'm your FinGenie AI Financial Advisor. I can help you with budgeting, investment advice, expense analysis, fraud detection, and more. What would you like to know today?",
      timestamp: new Date(Date.now() - 60000),
    },
  ])

  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim() || isLoading) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsLoading(true)

    try {
      // Get AI response with financial context
      const { text } = await generateText({
        model: "openai/gpt-4-mini",
        prompt: `You are FinGenie, an expert AI financial advisor. Provide personalized, actionable financial advice based on this user query. Include specific numbers, percentages, and actionable steps when relevant. Keep responses concise but comprehensive. User query: "${inputValue}"`,
      })

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: text,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])

      // Auto-speak response
      speakText(text)
    } catch (error) {
      console.error("[v0] AI response error:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: "I encountered an error processing your request. Please try again.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const startVoiceRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder

      const audioChunks: Blob[] = []
      mediaRecorder.addEventListener("dataavailable", (event) => {
        audioChunks.push(event.data)
      })

      mediaRecorder.addEventListener("stop", async () => {
        const audioBlob = new Blob(audioChunks)
        // In production, send to speech-to-text service
        console.log("[v0] Voice recording captured:", audioBlob.size)
        setInputValue("[Voice input placeholder]")
      })

      mediaRecorder.start()
      setIsRecording(true)
    } catch (error) {
      console.error("[v0] Microphone error:", error)
    }
  }

  const stopVoiceRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop())
      setIsRecording(false)
    }
  }

  const speakText = (text: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.95
      utterance.pitch = 1
      utterance.volume = 0.8

      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)

      window.speechSynthesis.cancel()
      window.speechSynthesis.speak(utterance)
    }
  }

  const copyMessage = (content: string) => {
    navigator.clipboard.writeText(content)
  }

  const setFeedback = (messageId: string, feedback: "positive" | "negative") => {
    setMessages((prev) => prev.map((msg) => (msg.id === messageId ? { ...msg, feedback } : msg)))
  }

  const suggestedQuestions = [
    "How can I reduce my monthly expenses by 20%?",
    "What's a good investment strategy for my age and risk profile?",
    "Explain tax-loss harvesting for my portfolio",
    "How should I allocate my $10,000 bonus?",
    "Is my spending pattern healthy?",
  ]

  return (
    <div className="space-y-6">
      {/* Advisor Header */}
      <Card className="p-6 border-blue-500/20 bg-gradient-to-r from-blue-600/10 to-purple-600/10">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">FinGenie AI Financial Advisor</h3>
            <p className="text-slate-400">24/7 conversational financial guidance powered by advanced AI</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">Status: Online</p>
            <div className="flex items-center gap-2 justify-end mt-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-400">Ready to assist</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Chat History */}
      <Card className="p-4 border-blue-500/20 bg-slate-800/30 h-96 overflow-y-auto flex flex-col">
        <div className="flex-1 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                  msg.type === "user"
                    ? "bg-blue-600 text-white rounded-br-none"
                    : "bg-slate-700 text-slate-100 rounded-bl-none"
                }`}
              >
                <p className="text-sm">{msg.content}</p>
                <p className="text-xs mt-2 opacity-70">{msg.timestamp.toLocaleTimeString()}</p>

                {msg.type === "assistant" && (
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-600">
                    <button
                      onClick={() => speakText(msg.content)}
                      className="p-1 hover:bg-slate-600 rounded"
                      title="Read aloud"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => copyMessage(msg.content)}
                      className="p-1 hover:bg-slate-600 rounded"
                      title="Copy message"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    {!msg.feedback && (
                      <>
                        <button
                          onClick={() => setFeedback(msg.id, "positive")}
                          className="p-1 hover:bg-green-600/30 rounded text-green-400"
                          title="Helpful"
                        >
                          <ThumbsUp className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setFeedback(msg.id, "negative")}
                          className="p-1 hover:bg-red-600/30 rounded text-red-400"
                          title="Not helpful"
                        >
                          <ThumbsDown className="w-4 h-4" />
                        </button>
                      </>
                    )}
                    {msg.feedback && (
                      <span className="text-xs text-slate-500">
                        {msg.feedback === "positive" ? "Marked helpful" : "Marked unhelpful"}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-700 text-slate-100 px-4 py-3 rounded-lg rounded-bl-none flex items-center gap-2">
                <Loader className="w-4 h-4 animate-spin" />
                <span className="text-sm">FinGenie is thinking...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </Card>

      {/* Suggested Questions */}
      {messages.length === 1 && (
        <Card className="p-4 border-blue-500/20">
          <p className="text-sm font-semibold text-slate-300 mb-3">Suggested questions:</p>
          <div className="grid grid-cols-1 gap-2">
            {suggestedQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setInputValue(q)
                }}
                className="text-left px-3 py-2 bg-slate-700/50 hover:bg-slate-600 rounded text-sm text-slate-300 hover:text-white transition"
              >
                • {q}
              </button>
            ))}
          </div>
        </Card>
      )}

      {/* Message Input */}
      <form onSubmit={handleSendMessage} className="space-y-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask me anything about your finances..."
            className="flex-1 px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isLoading}
          />
          <button
            type={isRecording ? "button" : "submit"}
            onClick={
              isRecording
                ? stopVoiceRecording
                : isLoading
                  ? undefined
                  : (e) => {
                      if (!isRecording) handleSendMessage(e)
                    }
            }
            disabled={isLoading && !isRecording}
            className="px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white rounded-lg font-semibold transition flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            Send
          </button>

          <button
            type="button"
            onClick={isRecording ? stopVoiceRecording : startVoiceRecording}
            className={`px-4 py-3 rounded-lg font-semibold transition flex items-center gap-2 ${
              isRecording ? "bg-red-600 hover:bg-red-700 text-white" : "bg-slate-700 hover:bg-slate-600 text-slate-200"
            }`}
          >
            {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            {isRecording ? "Stop" : "Voice"}
          </button>
        </div>

        <p className="text-xs text-slate-500 text-center">
          {isSpeaking ? "🔊 Speaking..." : "Type a question or use voice input (tap and speak)"}
        </p>
      </form>

      {/* Info Footer */}
      <Card className="p-4 border-slate-700 bg-slate-800/50">
        <p className="text-xs text-slate-400">
          <span className="font-semibold">Disclaimer:</span> This advisor provides general financial information only.
          Always consult with qualified professionals before making investment decisions. Past performance doesn't
          guarantee future results.
        </p>
      </Card>
    </div>
  )
}
