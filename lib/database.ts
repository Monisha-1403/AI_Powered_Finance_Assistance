import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ""
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""

export const supabase = createClient(supabaseUrl, supabaseKey)

// User operations
export async function createUser(userData: {
  email: string
  name: string
  annualIncome: number
  savingsGoal: number
  riskAppetite: string
}) {
  const { data, error } = await supabase.from("users").insert([userData]).select()

  if (error) throw error
  return data[0]
}

export async function getUser(userId: string) {
  const { data, error } = await supabase.from("users").select("*").eq("id", userId).single()

  if (error) throw error
  return data
}

// Transaction operations
export async function addTransaction(transactionData: {
  userId: string
  description: string
  amount: number
  category: string
  date: string
}) {
  const { data, error } = await supabase.from("transactions").insert([transactionData]).select()

  if (error) throw error
  return data[0]
}

export async function getTransactions(userId: string, month?: string) {
  let query = supabase.from("transactions").select("*").eq("user_id", userId)

  if (month) {
    query = query.eq("month_year", month)
  }

  const { data, error } = await query

  if (error) throw error
  return data
}

// Budget operations
export async function generateBudget(userId: string, budgetData: any) {
  const { data, error } = await supabase.from("budgets").insert([budgetData]).select()

  if (error) throw error
  return data[0]
}

// Goal operations
export async function createGoal(goalData: any) {
  const { data, error } = await supabase.from("goals").insert([goalData]).select()

  if (error) throw error
  return data[0]
}

export async function getGoals(userId: string) {
  const { data, error } = await supabase.from("goals").select("*").eq("user_id", userId)

  if (error) throw error
  return data
}

// Fraud alert operations
export async function createFraudAlert(alertData: any) {
  const { data, error } = await supabase.from("fraud_alerts").insert([alertData]).select()

  if (error) throw error
  return data[0]
}

// Chat log operations
export async function saveChatMessage(chatData: {
  userId: string
  userMessage: string
  aiResponse: string
  sentiment: string
}) {
  const { data, error } = await supabase.from("chat_logs").insert([chatData]).select()

  if (error) throw error
  return data[0]
}
