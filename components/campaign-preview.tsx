"use client"

import { ArrowUpRight, Clock, CheckCircle2, AlertCircle } from "lucide-react"

const campaigns = [
  {
    title: "Diwali Festival Sale",
    business: "Kirana Store - Mumbai",
    type: "Festival Offer",
    status: "active",
    leads: 234,
    conversion: "32%",
  },
  {
    title: "New Year EdTech Launch",
    business: "EdTech - Bangalore",
    type: "Product Launch",
    status: "active",
    leads: 189,
    conversion: "28%",
  },
  {
    title: "WhatsApp Flash Sale",
    business: "Boutique - Jaipur",
    type: "WhatsApp Promotion",
    status: "completed",
    leads: 156,
    conversion: "41%",
  },
  {
    title: "Summer Discount Drive",
    business: "Restaurant - Delhi",
    type: "Discount Sale",
    status: "draft",
    leads: 0,
    conversion: "-",
  },
  {
    title: "Social Media Blitz",
    business: "SaaS Startup - Pune",
    type: "Social Media Ad",
    status: "active",
    leads: 312,
    conversion: "22%",
  },
]

const statusConfig = {
  active: { label: "Active", icon: CheckCircle2, className: "text-accent bg-accent/15" },
  completed: { label: "Completed", icon: CheckCircle2, className: "text-primary bg-primary/15" },
  draft: { label: "Draft", icon: AlertCircle, className: "text-muted-foreground bg-secondary" },
}

export function CampaignPreview() {
  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-display font-semibold text-foreground mb-1">Recent Campaigns</h3>
          <p className="text-sm text-muted-foreground">Track performance of generated campaigns</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/50">
              <th className="text-left py-3 px-4 text-muted-foreground font-medium text-xs uppercase tracking-wider">Campaign</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium text-xs uppercase tracking-wider">Business</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium text-xs uppercase tracking-wider">Type</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium text-xs uppercase tracking-wider">Status</th>
              <th className="text-right py-3 px-4 text-muted-foreground font-medium text-xs uppercase tracking-wider">Leads</th>
              <th className="text-right py-3 px-4 text-muted-foreground font-medium text-xs uppercase tracking-wider">Conv.</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((campaign) => {
              const status = statusConfig[campaign.status as keyof typeof statusConfig]
              return (
                <tr
                  key={campaign.title}
                  className="border-b border-border/30 hover:bg-secondary/30 transition-colors group"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2 text-foreground font-medium">
                      {campaign.title}
                      <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">{campaign.business}</td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-1 rounded-md glass text-xs text-foreground">{campaign.type}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${status.className}`}>
                      <status.icon className="w-3 h-3" />
                      {status.label}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right text-foreground font-medium">{campaign.leads}</td>
                  <td className="py-3 px-4 text-right text-foreground font-medium">{campaign.conversion}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
