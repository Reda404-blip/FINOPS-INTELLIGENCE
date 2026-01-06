"use client"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { AnalysisResultCard } from "@/components/scenarios/analysis-result-card"
import { BudgetSummary } from "@/components/dashboard/budget-summary"
import { Overview } from "@/components/dashboard/overview"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { useFinancialOverview } from "@/hooks/useFinancialOverview"

const formatKpiValue = (value: number, format: "currency" | "percent" | "number") => {
  if (format === "currency") {
    return value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
  }
  if (format === "percent") {
    return `${(value * 100).toFixed(1)}%`
  }
  return value.toLocaleString("en-US")
}

export default function Home() {
  const { kpis, isLoading, error, source } = useFinancialOverview()

  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Finance Overview</h1>
        <p className="text-muted-foreground">
          A consolidated view of budgets, costs, and ledger performance with baseline data available out of the box.
        </p>
        <p className="text-xs text-muted-foreground">Data source: {source === "supabase" ? "Live" : "Baseline"}</p>
      </section>

      {isLoading ? (
        <div className="text-sm text-muted-foreground">Loading overview...</div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {kpis.map((kpi) => (
            <AnalysisResultCard
              key={kpi.id}
              title={kpi.label}
              value={formatKpiValue(kpi.value, kpi.format)}
              type={kpi.status === "risk" ? "negative" : kpi.status === "warning" ? "neutral" : "positive"}
              description={source === "baseline" ? "Baseline mode" : "Live data"}
            />
          ))}
        </section>
      )}

      {error && (
        <Alert>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Overview />
          <BudgetSummary />
        </div>
        <RecentActivity />
      </section>
    </div>
  )
}
