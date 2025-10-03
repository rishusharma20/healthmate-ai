import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface DashboardCardProps {
  title: string
  value: string | number
  description?: string
  icon: LucideIcon
  gradient: string
  trend?: {
    value: string
    isPositive: boolean
  }
}

export function DashboardCard({ title, value, description, icon: Icon, gradient, trend }: DashboardCardProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800",
        "bg-white dark:bg-gray-950 p-6 shadow-lg hover:shadow-xl transition-all duration-300",
        "hover:scale-[1.02] hover:border-purple-300 dark:hover:border-purple-700",
      )}
    >
      {/* Gradient background accent */}
      <div className={cn("absolute top-0 right-0 w-32 h-32 opacity-10 blur-3xl", gradient)} />

      <div className="relative z-10 space-y-4">
        <div className="flex items-center justify-between">
          <div
            className={cn(
              "flex items-center justify-center w-12 h-12 rounded-xl",
              gradient,
              "group-hover:scale-110 transition-transform duration-300",
            )}
          >
            <Icon className="h-6 w-6 text-white" />
          </div>
          {trend && (
            <span
              className={cn(
                "text-sm font-medium px-2 py-1 rounded-full",
                trend.isPositive
                  ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                  : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
              )}
            >
              {trend.value}
            </span>
          )}
        </div>

        <div>
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{title}</h3>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
          {description && <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">{description}</p>}
        </div>
      </div>
    </div>
  )
}
