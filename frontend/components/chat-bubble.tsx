"use client"

import { Bot, User } from "lucide-react"
import { RecommendationCard } from "@/components/recommendation-card"
import { FeedbackCard } from "@/components/feedback-card"
import type { Message } from "@/types/chat"

interface ChatBubbleProps {
  message: Message
}

export function ChatBubble({ message }: ChatBubbleProps) {
  const isAI = message.type === "ai"

  return (
    <div className={`flex gap-3 animate-slide-up ${isAI ? "justify-start" : "justify-end"}`}>
      {isAI && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center">
          <Bot className="h-5 w-5 text-white" />
        </div>
      )}

      <div className={`flex flex-col gap-3 max-w-[80%] md:max-w-[70%]`}>
        <div
          className={`rounded-2xl px-4 py-3 shadow-sm ${
            isAI
              ? "bg-card border border-border/50 text-card-foreground"
              : "bg-gradient-to-r from-primary to-accent text-white"
          }`}
        >
          <p className="text-sm md:text-base leading-relaxed">{message.content}</p>
        </div>

        {message.recommendations && message.recommendations.length > 0 && (
          <div className="space-y-2">
            {message.recommendations.map((rec, index) => (
              <RecommendationCard key={index} recommendation={rec} />
            ))}
          </div>
        )}

        {isAI && message.recommendations && <FeedbackCard messageId={message.id} />}
      </div>

      {!isAI && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center">
          <User className="h-5 w-5 text-white" />
        </div>
      )}
    </div>
  )
}
