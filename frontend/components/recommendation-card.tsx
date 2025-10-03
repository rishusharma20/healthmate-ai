"use client"

import { Home, Stethoscope, AlertCircle } from "lucide-react"
import type { Recommendation } from "@/types/chat"

interface RecommendationCardProps {
  recommendation: Recommendation
}

export function RecommendationCard({ recommendation }: RecommendationCardProps) {
  const config = {
    "home-remedy": {
      icon: Home,
      bgColor: "bg-success/10",
      borderColor: "border-success/30",
      iconColor: "text-success",
      badgeColor: "bg-success text-success-foreground",
      label: "Home Care",
    },
    "see-doctor": {
      icon: Stethoscope,
      bgColor: "bg-warning/10",
      borderColor: "border-warning/30",
      iconColor: "text-warning",
      badgeColor: "bg-warning text-warning-foreground",
      label: "See Doctor",
    },
    emergency: {
      icon: AlertCircle,
      bgColor: "bg-destructive/10",
      borderColor: "border-destructive/30",
      iconColor: "text-destructive",
      badgeColor: "bg-destructive text-destructive-foreground",
      label: "Emergency",
    },
  }

  const { icon: Icon, bgColor, borderColor, iconColor, badgeColor, label } = config[recommendation.type]

  return (
    <div
      className={`group p-4 rounded-xl border ${bgColor} ${borderColor} hover:shadow-md transition-all duration-300 hover:scale-[1.02]`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`flex-shrink-0 w-10 h-10 rounded-lg ${bgColor} border ${borderColor} flex items-center justify-center group-hover:rotate-6 transition-transform`}
        >
          <Icon className={`h-5 w-5 ${iconColor}`} />
        </div>
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${badgeColor}`}>{label}</span>
          </div>
          <h4 className="font-semibold text-sm">{recommendation.title}</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">{recommendation.description}</p>
        </div>
      </div>
    </div>
  )
}
