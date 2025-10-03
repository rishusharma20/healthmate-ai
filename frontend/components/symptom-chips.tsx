"use client"

import { Thermometer, Wind, Brain, Droplets, Activity, Pill } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SymptomChipsProps {
  onSelect: (symptom: string) => void
}

const symptoms = [
  { label: "Fever", icon: Thermometer, color: "from-destructive to-accent" },
  { label: "Cough", icon: Wind, color: "from-secondary to-primary" },
  { label: "Headache", icon: Brain, color: "from-primary to-accent" },
  { label: "Fatigue", icon: Activity, color: "from-accent to-secondary" },
  { label: "Nausea", icon: Droplets, color: "from-primary to-secondary" },
  { label: "Sore Throat", icon: Pill, color: "from-accent to-primary" },
]

export function SymptomChips({ onSelect }: SymptomChipsProps) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-muted-foreground">Quick symptoms:</p>
      <div className="flex flex-wrap gap-2">
        {symptoms.map((symptom) => {
          const Icon = symptom.icon
          return (
            <Button
              key={symptom.label}
              variant="outline"
              size="sm"
              onClick={() => onSelect(symptom.label)}
              className="group rounded-full border-2 hover:scale-105 transition-all duration-300 hover:shadow-md"
            >
              <div className={`mr-2 p-1 rounded-full bg-gradient-to-r ${symptom.color}`}>
                <Icon className="h-3 w-3 text-white" />
              </div>
              {symptom.label}
            </Button>
          )
        })}
      </div>
    </div>
  )
}
