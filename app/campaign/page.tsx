"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Loader2, Sparkles, Copy, Check } from "lucide-react"

const categories = [
  "Kirana Stores",
  "E-commerce Sellers",
  "Real Estate Agents",
  "EdTech Institutes",
  "Healthcare Clinics",
  "Restaurants & Cloud Kitchens",
  "Local Boutiques",
  "Freelancers & Digital Creators",
  "Startups & SaaS Companies",
]

const cities = [
  "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai",
  "Kolkata", "Pune", "Ahmedabad", "Jaipur", "Lucknow",
  "Chandigarh", "Indore", "Bhopal", "Nagpur", "Coimbatore",
  "Kochi", "Surat", "Vadodara", "Visakhapatnam", "Patna",
]

const campaignTypes = [
  "Festival Offer",
  "Discount Sale",
  "Product Launch",
  "Social Media Ad",
  "WhatsApp Promotion",
]

const tones = ["Professional", "Emotional", "Promotional", "Youth-focused"]

export default function CampaignPage() {
  const [form, setForm] = useState({
    category: "",
    product: "",
    audience: "",
    city: "",
    campaignType: "",
    tone: "",
  })
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setResult("")

    try {
      const payload = { type: "campaign", ...form }
      console.log("[v0] Campaign payload:", payload)
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      console.log("[v0] Campaign response status:", res.status)
      const data = await res.json()
      console.log("[v0] Campaign response data:", data)
      if (data.error) {
        setResult("Error: " + data.error)
      } else {
        setResult(data.result)
      }
    } catch (err) {
      console.error("[v0] Campaign fetch error:", err)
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
            <Sparkles className="w-4 h-4" />
            <span>AI Campaign Generator</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground text-balance mb-3">
            Generate Marketing Campaigns
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Create tailored marketing campaigns for any Indian business category with AI-powered content generation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 space-y-5">
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-foreground mb-2">
                Business Category
              </label>
              <select
                id="category"
                value={form.category}
                onChange={(e) => updateForm("category", e.target.value)}
                required
                className="w-full rounded-xl bg-secondary/50 border border-border/50 px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              >
                <option value="">Select a category</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="product" className="block text-sm font-medium text-foreground mb-2">
                Product / Service Name
              </label>
              <input
                id="product"
                type="text"
                value={form.product}
                onChange={(e) => updateForm("product", e.target.value)}
                required
                placeholder="e.g., Fresh organic groceries"
                className="w-full rounded-xl bg-secondary/50 border border-border/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>

            <div>
              <label htmlFor="audience" className="block text-sm font-medium text-foreground mb-2">
                Target Audience
              </label>
              <input
                id="audience"
                type="text"
                value={form.audience}
                onChange={(e) => updateForm("audience", e.target.value)}
                required
                placeholder="e.g., Young professionals aged 25-35"
                className="w-full rounded-xl bg-secondary/50 border border-border/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="city" className="block text-sm font-medium text-foreground mb-2">
                  City
                </label>
                <select
                  id="city"
                  value={form.city}
                  onChange={(e) => updateForm("city", e.target.value)}
                  required
                  className="w-full rounded-xl bg-secondary/50 border border-border/50 px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                >
                  <option value="">Select city</option>
                  {cities.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="campaignType" className="block text-sm font-medium text-foreground mb-2">
                  Campaign Type
                </label>
                <select
                  id="campaignType"
                  value={form.campaignType}
                  onChange={(e) => updateForm("campaignType", e.target.value)}
                  required
                  className="w-full rounded-xl bg-secondary/50 border border-border/50 px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                >
                  <option value="">Select type</option>
                  {campaignTypes.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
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
                  Generating Campaign...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate Campaign
                </>
              )}
            </button>
          </form>

          <div className="glass rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-foreground">Campaign Output</h2>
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
                  <p className="text-sm">AI is crafting your campaign...</p>
                </div>
              ) : result ? (
                <pre className="whitespace-pre-wrap text-sm text-foreground leading-relaxed font-sans">
                  {result}
                </pre>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                  <Sparkles className="w-10 h-10 mb-3 opacity-40" />
                  <p className="text-sm">Fill in the form and generate your first campaign</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
