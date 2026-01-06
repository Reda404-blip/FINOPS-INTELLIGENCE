"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BarChart2, Calculator, CreditCard, FileText, Home, Target } from "lucide-react"
import { cn } from "@/lib/utils"

export function Sidebar() {
  const pathname = usePathname()

  const routes = [
    {
      href: "/",
      icon: Home,
      title: "Finance Overview",
    },
    {
      href: "/costs",
      icon: Calculator,
      title: "Cost Structure",
    },
    {
      href: "/accounting",
      icon: FileText,
      title: "Accounting",
    },
    {
      href: "/budgets",
      icon: CreditCard,
      title: "Budget Performance",
    },
    {
      href: "/variance",
      icon: BarChart2,
      title: "Variance Analysis",
    },
    {
      href: "/scenarios",
      icon: Target,
      title: "Scenario Modeling",
    },
  ]

  return (
    <div className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200">
      <div className="p-6">
        <h1 className="text-xl font-bold">Financial Performance Suite</h1>
      </div>
      <nav className="flex-1 overflow-y-auto">
        <ul className="space-y-1 px-2">
          {routes.map((route) => (
            <li key={route.href}>
              <Link
                href={route.href}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium",
                  pathname === route.href
                    ? "bg-gray-100 text-gray-900"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900",
                )}
              >
                <route.icon className="h-5 w-5" />
                {route.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
