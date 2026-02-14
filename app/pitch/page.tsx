"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Loader2, Mic, Copy, Check } from "lucide-react"

const personas = [
  "Budget-Conscious Buyer",
  "Premium Customer",
  "First-Time Buyer",
  "Returning Customer",
  "Enterprise Decision Maker",
  "Small Business Owner",
  "Tech-Savvy Millennial",
  "Traditional Business Owner",
]

const industries = [
  "Retail", "Technology", "Healthcare", "Education",
  "Real Estate", "Food & Beverage", "Fashion",
  "Financial Services", "Manufacturing", "Services",
]

const tones = ["Persuasive", "Consultative", "Friendly", "Urgent", "Professional"]

export default function PitchPage() {
  const [form, setForm] = useState({
    product: "",
    persona: "",
    tone: "",
    painPoints: "",
    industry: "",
  })
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setResult("")

    try {
      const payload = { type: "pitch", ...form }
      console.log("[v0] Pitch payload:", payload)
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      console.log("[v0] Pitch response status:", res.status)
      const data = await res.json()
      console.log("[v0] Pitch response data:", data)
      if (data.error) {
        setResult("Error: " + data.error)
      } else {
        setResult(data.result)
      }
    } catch (err) {
      console.error("[v0] Pitch fetch error:", err)
      setResult("An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const updateForm = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-16 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary mb-4">
            <Mic className="w-4 h-4" />
            <span>AI Sales Pitch Generator</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground text-balance mb-3">
            Generate Sales Pitches
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Create personalized, persuasive sales scripts adapted to any customer persona and industry.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 space-y-5">
            <div>
              <label htmlFor="product" className="block text-sm font-medium text-foreground mb-2">
                Product / Service
              </label>
              <input
                id="product"
                type="text"
                value={form.product}
                onChange={(e) => updateForm("product", e.target.value)}
                required
                placeholder="e.g., Cloud-based inventory management"
                className="w-full rounded-xl bg-secondary/50 border border-border/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>

            <div>
              <label htmlFor="industry" className="block text-sm font-medium text-foreground mb-2">
                Industry
              </label>
              <select
                id="industry"
                value={form.industry}
                onChange={(e) => updateForm("industry", e.target.value)}
                required
                className="w-full rounded-xl bg-secondary/50 border border-border/50 px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              >
                <option value="">Select industry</option>
                {industries.map((i) => (
                  <option key={i} value={i}>{i}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="persona" className="block text-sm font-medium text-foreground mb-2">
                Customer Persona
              </label>
              <select
                id="persona"
                value={form.persona}
                onChange={(e) => updateForm("persona", e.target.value)}
                required
                className="w-full rounded-xl bg-secondary/50 border border-border/50 px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              >
                <option value="">Select persona</option>
                {personas.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="painPoints" className="block text-sm font-medium text-foreground mb-2">
                Customer Pain Points
              </label>
              <textarea
                id="painPoints"
                value={form.painPoints}
                onChange={(e) => updateForm("painPoints", e.target.value)}
                required
                rows={3}
                placeholder="e.g., Struggling with manual inventory tracking, high wastage, no real-time data"
                className="w-full rounded-xl bg-secondary/50 border border-border/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
              />
            </div>

            <div>
              <label htmlFor="tone" className="block text-sm font-medium text-foreground mb-2">
                Tone
              </label>
              <div className="flex flex-wrap gap-2">
                {tones.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => updateForm("tone", t)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      form.tone === t
                        ? "bg-primary text-primary-foreground"
                        : "glass text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !form.tone}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Generating Pitch...
                </>
              ) : (
                <>
                  <Mic className="w-4 h-4" />
                  Generate Sales Pitch
                </>
              )}
            </button>
          </form>

          <div className="glass rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-foreground">Sales Pitch Output</h2>
              {result && !loading && (
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium glass text-muted-foreground hover:text-foreground transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              )}
            </div>
            <div className="flex-1 rounded-xl bg-secondary/30 border border-border/30 p-5 overflow-auto min-h-[400px]">
              {loading ? (
                <div className="flex flex-col items-center justify-center h-full gap-3 text-muted-foreground">
                  <Loader2 className="w-8 h-8 animate-spin text-primary" />
                  <p className="text-sm">AI is writing your pitch...</p>
                </div>
              ) : result ? (
                <pre className="whitespace-pre-wrap text-sm text-foreground leading-relaxed font-sans">
                  {result}
                </pre>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                  <Mic className="w-10 h-10 mb-3 opacity-40" />
                  <p className="text-sm">Fill in the form to generate your sales pitch</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
