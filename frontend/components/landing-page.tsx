"use client"

import { Sparkles, Activity, AlertCircle, Star, TrendingUp } from "lucide-react"
import { DashboardCard } from "./dashboard-card"

interface LandingPageProps {
  onStartChat: () => void
}

export function LandingPage({ onStartChat }: LandingPageProps) {
  return (
    <div className="relative min-h-screen">
      {/* Full-screen centered hero section */}
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-4xl mx-auto space-y-8 animate-fade-in">
          {/* Oversized title with vibrant gradient and glow effect */}
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent animate-gradient-shift drop-shadow-glow">
              HealthMate AI
            </span>
          </h1>

          {/* Tagline in softer pastel tones */}
          <p className="text-xl sm:text-2xl md:text-3xl font-medium text-pink-200/90 dark:text-pink-200/80 tracking-wide">
            Your AI-powered wellness buddy
          </p>

          {/* CTA button with gradient and hover animation */}
          <div className="pt-4">
            <button
              onClick={onStartChat}
              className="group relative inline-flex items-center gap-3 px-8 py-4 text-lg font-semibold text-white rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
              <span>Get Started</span>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300 -z-10" />
            </button>
          </div>

          {/* Subtle floating animation for visual interest */}
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-pink-500/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl animate-float-delayed" />
        </div>
      </div>

      <div className="px-4 py-16 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mb-4">
            Real-Time Health Insights
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            See how HealthMate AI is helping users stay informed and healthy
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <DashboardCard
            title="Most Common Symptoms Today"
            value="Headache"
            description="32% of consultations"
            icon={Activity}
            gradient="bg-gradient-to-br from-pink-500 to-rose-500"
            trend={{ value: "+12%", isPositive: false }}
          />
          <DashboardCard
            title="Urgency Distribution"
            value="78%"
            description="Low urgency cases"
            icon={AlertCircle}
            gradient="bg-gradient-to-br from-purple-500 to-indigo-500"
            trend={{ value: "+5%", isPositive: true }}
          />
          <DashboardCard
            title="User Feedback Rating"
            value="4.8"
            description="Out of 5 stars"
            icon={Star}
            gradient="bg-gradient-to-br from-blue-500 to-cyan-500"
            trend={{ value: "+0.3", isPositive: true }}
          />
          <DashboardCard
            title="Active Users Today"
            value="2,847"
            description="Getting health guidance"
            icon={TrendingUp}
            gradient="bg-gradient-to-br from-violet-500 to-purple-500"
            trend={{ value: "+18%", isPositive: true }}
          />
        </div>
      </div>

      <footer className="px-4 py-8 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-6 text-center">
            <p className="text-yellow-800 dark:text-yellow-200 font-medium text-sm sm:text-base">
              ⚠️ Not a medical diagnosis. For emergencies, call your doctor.
            </p>
          </div>
          <p className="text-center text-gray-500 dark:text-gray-400 text-sm mt-6">
            © 2025 HealthMate AI. Your friendly AI health assistant.
          </p>
        </div>
      </footer>
    </div>
  )
}
