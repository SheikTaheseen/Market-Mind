import { Brain } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border/50 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/20 border border-primary/30">
            <Brain className="w-4 h-4 text-primary" />
          </div>
          <span className="font-display font-bold text-foreground">MarketMind</span>
        </div>

        <nav className="flex items-center gap-6 text-sm text-muted-foreground" aria-label="Footer navigation">
          <Link href="/campaign" className="hover:text-foreground transition-colors">Campaigns</Link>
          <Link href="/pitch" className="hover:text-foreground transition-colors">Sales Pitch</Link>
          <Link href="/leads" className="hover:text-foreground transition-colors">Lead Intel</Link>
          <Link href="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link>
        </nav>

        <p className="text-xs text-muted-foreground">
          Built with AI for Indian Businesses
        </p>
      </div>
    </footer>
  )
}
