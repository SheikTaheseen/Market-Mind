"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts"

const leadData = [
  { tier: "Tier 1 - High", count: 142, probability: 78 },
  { tier: "Tier 1 - Med", count: 89, probability: 52 },
  { tier: "Tier 1 - Low", count: 34, probability: 18 },
  { tier: "Tier 2 - High", count: 98, probability: 72 },
  { tier: "Tier 2 - Med", count: 156, probability: 45 },
  { tier: "Tier 2 - Low", count: 67, probability: 22 },
  { tier: "Tier 3 - High", count: 54, probability: 65 },
  { tier: "Tier 3 - Med", count: 112, probability: 38 },
]

const getBarColor = (probability: number) => {
  if (probability >= 65) return "hsl(168, 84%, 42%)"
  if (probability >= 40) return "hsl(199, 89%, 48%)"
  return "hsl(215, 20%, 45%)"
}

export function LeadChart() {
  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="font-display font-semibold text-foreground mb-1">Lead Probability Distribution</h3>
      <p className="text-sm text-muted-foreground mb-6">Conversion probability by city tier and classification</p>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={leadData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 18%)" />
            <XAxis
              dataKey="tier"
              tick={{ fontSize: 11, fill: "hsl(215, 20%, 55%)" }}
              axisLine={{ stroke: "hsl(222, 30%, 18%)" }}
              tickLine={false}
              angle={-30}
              textAnchor="end"
              height={60}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "hsl(215, 20%, 55%)" }}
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
              cursor={{ fill: "hsl(222, 30%, 14%)", opacity: 0.3 }}
            />
            <Bar dataKey="count" radius={[6, 6, 0, 0]}>
              {leadData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getBarColor(entry.probability)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
