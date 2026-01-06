"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { hasSupabaseConfig } from "@/lib/supabase"

export function Header() {
  const pathname = usePathname()
  const [dataSource, setDataSource] = useState<"Baseline" | "Live">("Baseline")

  useEffect(() => {
    setDataSource(hasSupabaseConfig() ? "Live" : "Baseline")
  }, [])

  const getPageTitle = () => {
    if (pathname === "/") return "Finance Overview"
    if (pathname === "/costs") return "Cost Structure"
    if (pathname === "/accounting") return "Accounting"
    if (pathname === "/budgets") return "Budget Performance"
    if (pathname === "/variance") return "Variance Analysis"
    if (pathname.startsWith("/scenarios")) return "Scenario Modeling"
    return "Financial Performance Suite"
  }

  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="flex items-center">
        <h2 className="text-lg font-medium">{getPageTitle()}</h2>
      </div>
      <div className="flex items-center text-sm text-gray-500">
        Data source: <span className="ml-1 font-medium text-gray-900">{dataSource}</span>
      </div>
    </header>
  )
}
