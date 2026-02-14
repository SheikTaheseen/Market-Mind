"use client"

import Link from "next/link"
import { ArrowRight, Zap, TrendingUp, Globe } from "lucide-react"

function FloatingOrb({ className }: { className?: string }) {
  return (
    <div
      className={`absolute rounded-full blur-3xl opacity-20 ${className}`}
    />
  )
}

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <FloatingOrb className="w-96 h-96 bg-primary -top-20 -right-20 animate-float" />
      <FloatingOrb className="w-72 h-72 bg-accent bottom-20 -left-10 animate-float-delayed" />
      <FloatingOrb className="w-56 h-56 bg-primary/60 top-1/2 left-1/3 animate-float" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(199_89%_48%/0.08)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary mb-8 animate-slide-up">
          <Zap className="w-4 h-4" />
          <span>Powered by Generative AI</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold text-foreground leading-tight text-balance animate-slide-up mb-6">
          AI-Powered Intelligence for{" "}
          <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
            Smarter Sales & Marketing
          </span>{" "}
          in India
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up leading-relaxed">
          Empowering MSMEs, startups, kirana stores, and freelancers with automated
          marketing campaigns, intelligent lead scoring, and AI-driven sales strategies.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up">
          <Link
            href="/campaign"
            className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-base transition-all duration-300 hover:scale-105 animate-pulse-glow"
          >
            Start Generating Campaigns
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl glass text-foreground font-semibold text-base transition-all duration-300 hover:bg-secondary/80"
          >
            View Dashboard
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20 max-w-3xl mx-auto">
          {[
            { icon: Zap, label: "Campaign Generator", desc: "Multi-category AI campaigns" },
            { icon: TrendingUp, label: "Lead Intelligence", desc: "Predictive scoring engine" },
            { icon: Globe, label: "India-First", desc: "Built for Indian businesses" },
          ].map((item) => (
            <div
              key={item.label}
              className="glass rounded-2xl p-6 text-center transition-all duration-300 hover:bg-card/80 hover:-translate-y-1 group"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-1">{item.label}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
