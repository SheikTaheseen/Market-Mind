"use client"

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const growthData = [
  { month: "Jan", revenue: 120, leads: 45, campaigns: 22 },
  { month: "Feb", revenue: 145, leads: 58, campaigns: 31 },
  { month: "Mar", revenue: 168, leads: 72, campaigns: 38 },
  { month: "Apr", revenue: 195, leads: 89, campaigns: 45 },
  { month: "May", revenue: 230, leads: 112, campaigns: 52 },
  { month: "Jun", revenue: 278, leads: 138, campaigns: 64 },
  { month: "Jul", revenue: 320, leads: 165, campaigns: 78 },
  { month: "Aug", revenue: 385, leads: 198, campaigns: 91 },
]

export function GrowthProjection() {
  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="font-display font-semibold text-foreground mb-1">Business Growth Projection</h3>
      <p className="text-sm text-muted-foreground mb-6">Revenue, leads, and campaigns over time</p>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={growthData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(199, 89%, 48%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(199, 89%, 48%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(168, 84%, 42%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(168, 84%, 42%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 18%)" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: "hsl(215, 20%, 55%)" }}
              axisLine={{ stroke: "hsl(222, 30%, 18%)" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "hsl(215, 20%, 55%)" }}
              axisLine={{ stroke: "hsl(222, 30%, 18%)" }}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(222, 47%, 9%)",
                border: "1px solid hsl(222, 30%, 18%)",
                borderRadius: "12px",
                color: "hsl(210, 40%, 96%)",
                fontSize: 12,
              }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="hsl(199, 89%, 48%)"
              fillOpacity={1}
              fill="url(#colorRevenue)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="leads"
              stroke="hsl(168, 84%, 42%)"
              fillOpacity={1}
              fill="url(#colorLeads)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center gap-6 mt-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary" />
          <span className="text-muted-foreground">Revenue (Lakhs)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-accent" />
          <span className="text-muted-foreground">Leads</span>
        </div>
      </div>
    </div>
  )
}
