"use client"

import { Navigation } from "@/components/navigation"
import { DashboardStats } from "@/components/dashboard-stats"
import { LeadChart } from "@/components/lead-chart"
import { CampaignPreview } from "@/components/campaign-preview"
import { GrowthProjection } from "@/components/growth-projection"

export default function DashboardPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-16 px-6 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
            Smart Insight Dashboard
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            Real-time analytics, lead intelligence, and campaign performance at a glance.
          </p>
        </div>

        <DashboardStats />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <LeadChart />
          <GrowthProjection />
        </div>

        <div className="mt-6">
          <CampaignPreview />
        </div>
      </main>
    </div>
  )
}
