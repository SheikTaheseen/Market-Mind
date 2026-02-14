"use client"

import { TrendingUp, Users, Target, BarChart3 } from "lucide-react"

const stats = [
  {
    label: "Campaigns Generated",
    value: "1,247",
    change: "+12.5%",
    trend: "up" as const,
    icon: Target,
  },
  {
    label: "Leads Analyzed",
    value: "3,891",
    change: "+8.3%",
    trend: "up" as const,
    icon: Users,
  },
  {
    label: "Conversion Rate",
    value: "24.7%",
    change: "+3.1%",
    trend: "up" as const,
    icon: TrendingUp,
  },
  {
    label: "Active Businesses",
    value: "462",
    change: "+18.2%",
    trend: "up" as const,
    icon: BarChart3,
  },
]

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="glass rounded-2xl p-5 transition-all duration-300 hover:bg-card/80 hover:-translate-y-0.5 group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <stat.icon className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xs font-medium text-accent">{stat.change}</span>
          </div>
          <p className="font-display text-2xl font-bold text-foreground mb-1">{stat.value}</p>
          <p className="text-sm text-muted-foreground">{stat.label}</p>
        </div>
      ))}
    </div>
  )
}
