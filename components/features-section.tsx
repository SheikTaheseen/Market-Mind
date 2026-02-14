"use client"

import { Target, Mic, Users, BarChart3, Sparkles, ShieldCheck } from "lucide-react"

const features = [
  {
    icon: Target,
    title: "Multi-Category Campaigns",
    description:
      "Generate marketing campaigns for Kirana stores, e-commerce, real estate, EdTech, healthcare, restaurants, boutiques, freelancers, and startups.",
  },
  {
    icon: Mic,
    title: "AI Sales Pitch Generator",
    description:
      "Create personalized sales scripts adapted to customer personas with adjustable tone and style.",
  },
  {
    icon: Users,
    title: "Predictive Lead Intelligence",
    description:
      "Score leads with AI using engagement data, purchase history, and location tier for precise conversion predictions.",
  },
  {
    icon: BarChart3,
    title: "Smart Insight Dashboard",
    description:
      "Visualize campaign performance, lead probabilities, and business growth projections in real time.",
  },
  {
    icon: Sparkles,
    title: "India-First Design",
    description:
      "Tailored for Indian festivals, WhatsApp promotions, and local business needs across Tier 1-3 cities.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise-Grade AI",
    description:
      "Powered by advanced LLMs through Groq for blazing-fast inference and reliable outputs.",
  },
]

export function FeaturesSection() {
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground text-balance mb-4">
            Everything You Need to Grow
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
            A complete AI-powered toolkit designed specifically for Indian businesses and entrepreneurs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="glass rounded-2xl p-6 transition-all duration-300 hover:bg-card/80 hover:-translate-y-1 group"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground text-lg mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
