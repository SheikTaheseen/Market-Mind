"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Loader2, Users, ArrowUpRight, ArrowRight, AlertCircle } from "lucide-react"

interface LeadResult {
  classification: string
  conversionProbability: number
  followUpStrategy: string
  keyInsights: string[]
  recommendedChannels: string[]
  estimatedValue: string
  urgency: string
  nextBestAction: string
}

export default function LeadsPage() {
  const [form, setForm] = useState({
    age: "",
    engagementScore: "",
    purchaseHistory: "",
    locationTier: "",
    industry: "",
    lastInteraction: "",
  })
  const [result, setResult] = useState<LeadResult | null>(null)
  const [rawResult, setRawResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setResult(null)
    setRawResult("")
    setError("")

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "lead", ...form }),
      })
      const data = await res.json()
      if (data.error) {
        setError(data.error)
      } else {
        setRawResult(data.result)
        try {
          const cleaned = data.result.replace(/```json\n?|```\n?/g, "").trim()
          const parsed = JSON.parse(cleaned)
          setResult(parsed)
        } catch {
          setRawResult(data.result)
        }
      }
    } catch {
      setError("An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const updateForm = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const getClassColor = (classification: string) => {
    switch (classification) {
      case "High": return "text-accent bg-accent/15 border-accent/30"
      case "Medium": return "text-yellow-400 bg-yellow-400/15 border-yellow-400/30"
      case "Low": return "text-destructive bg-destructive/15 border-destructive/30"
      default: return "text-muted-foreground bg-secondary border-border"
    }
  }

  const getProbColor = (prob: number) => {
    if (prob >= 70) return "bg-accent"
    if (prob >= 40) return "bg-yellow-400"
    return "bg-destructive"
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-16 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary mb-4">
            <Users className="w-4 h-4" />
            <span>Predictive Lead Intelligence</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground text-balance mb-3">
            Lead Intelligence Engine
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Score and classify leads using AI with engagement data, purchase history, and location tier analysis.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="age" className="block text-sm font-medium text-foreground mb-2">
                  Age
                </label>
                <input
                  id="age"
                  type="number"
                  value={form.age}
                  onChange={(e) => updateForm("age", e.target.value)}
                  required
                  placeholder="e.g., 32"
                  min="18"
                  max="100"
                  className="w-full rounded-xl bg-secondary/50 border border-border/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>
              <div>
                <label htmlFor="engagementScore" className="block text-sm font-medium text-foreground mb-2">
                  Engagement Score (0-100)
                </label>
                <input
                  id="engagementScore"
                  type="number"
                  value={form.engagementScore}
                  onChange={(e) => updateForm("engagementScore", e.target.value)}
                  required
                  placeholder="e.g., 75"
                  min="0"
                  max="100"
                  className="w-full rounded-xl bg-secondary/50 border border-border/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="purchaseHistory" className="block text-sm font-medium text-foreground mb-2">
                Purchase History
              </label>
              <textarea
                id="purchaseHistory"
                value={form.purchaseHistory}
                onChange={(e) => updateForm("purchaseHistory", e.target.value)}
                required
                rows={2}
                placeholder="e.g., 3 purchases in last 6 months, avg order value INR 5000"
                className="w-full rounded-xl bg-secondary/50 border border-border/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="locationTier" className="block text-sm font-medium text-foreground mb-2">
                  Location Tier
                </label>
                <select
                  id="locationTier"
                  value={form.locationTier}
                  onChange={(e) => updateForm("locationTier", e.target.value)}
                  required
                  className="w-full rounded-xl bg-secondary/50 border border-border/50 px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                >
                  <option value="">Select tier</option>
                  <option value="Tier 1">Tier 1 City</option>
                  <option value="Tier 2">Tier 2 City</option>
                  <option value="Tier 3">Tier 3 City</option>
                </select>
              </div>
              <div>
                <label htmlFor="industry" className="block text-sm font-medium text-foreground mb-2">
                  Industry
                </label>
                <input
                  id="industry"
                  type="text"
                  value={form.industry}
                  onChange={(e) => updateForm("industry", e.target.value)}
                  placeholder="e.g., Retail"
                  className="w-full rounded-xl bg-secondary/50 border border-border/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="lastInteraction" className="block text-sm font-medium text-foreground mb-2">
                Last Interaction
              </label>
              <input
                id="lastInteraction"
                type="text"
                value={form.lastInteraction}
                onChange={(e) => updateForm("lastInteraction", e.target.value)}
                placeholder="e.g., Visited pricing page 2 days ago"
                className="w-full rounded-xl bg-secondary/50 border border-border/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Analyzing Lead...
                </>
              ) : (
                <>
                  <Users className="w-4 h-4" />
                  Analyze Lead
                </>
              )}
            </button>
          </form>

          <div className="glass rounded-2xl p-6 flex flex-col">
            <h2 className="font-display font-semibold text-foreground mb-4">Lead Intelligence Report</h2>

            <div className="flex-1 rounded-xl bg-secondary/30 border border-border/30 p-5 overflow-auto min-h-[400px]">
              {loading ? (
                <div className="flex flex-col items-center justify-center h-full gap-3 text-muted-foreground">
                  <Loader2 className="w-8 h-8 animate-spin text-primary" />
                  <p className="text-sm">AI is analyzing lead data...</p>
                </div>
              ) : error ? (
                <div className="flex flex-col items-center justify-center h-full gap-3 text-destructive">
                  <AlertCircle className="w-8 h-8" />
                  <p className="text-sm">{error}</p>
                </div>
              ) : result ? (
                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <div className={`px-4 py-2 rounded-lg border text-sm font-bold ${getClassColor(result.classification)}`}>
                      {result.classification} Priority
                    </div>
                    <div className={`px-4 py-2 rounded-lg border text-sm font-bold ${getClassColor(result.urgency)}`}>
                      {result.urgency} Urgency
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">Conversion Probability</p>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-3 rounded-full bg-secondary overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-1000 ${getProbColor(result.conversionProbability)}`}
                          style={{ width: `${result.conversionProbability}%` }}
                        />
                      </div>
                      <span className="text-lg font-bold text-foreground">{result.conversionProbability}%</span>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">Estimated Value</p>
                    <p className="text-foreground font-semibold">{result.estimatedValue}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">Key Insights</p>
                    <ul className="space-y-2">
                      {result.keyInsights.map((insight, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                          <ArrowUpRight className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                          {insight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">Follow-up Strategy</p>
                    <p className="text-sm text-foreground leading-relaxed">{result.followUpStrategy}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">Recommended Channels</p>
                    <div className="flex flex-wrap gap-2">
                      {result.recommendedChannels.map((ch, i) => (
                        <span key={i} className="px-3 py-1 rounded-lg glass text-xs text-foreground font-medium">
                          {ch}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="glass rounded-xl p-4">
                    <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Next Best Action</p>
                    <p className="text-sm text-primary font-medium flex items-center gap-2">
                      <ArrowRight className="w-4 h-4" />
                      {result.nextBestAction}
                    </p>
                  </div>
                </div>
              ) : rawResult ? (
                <pre className="whitespace-pre-wrap text-sm text-foreground leading-relaxed font-sans">
                  {rawResult}
                </pre>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                  <Users className="w-10 h-10 mb-3 opacity-40" />
                  <p className="text-sm">Enter lead data to get AI-powered intelligence</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
