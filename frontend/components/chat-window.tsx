"use client"

import { useEffect, useRef } from "react"
import { ChatBubble } from "@/components/chat-bubble"
import { LoadingBubble } from "@/components/loading-bubble"
import { FeedbackCard } from "@/components/feedback-card"
import type { Message } from "@/types/chat"

interface ChatWindowProps {
  messages: Message[]
  isLoading: boolean
}

export function ChatWindow({ messages, isLoading }: ChatWindowProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isLoading])

  return (
    <div
      ref={scrollRef}
      className="flex-1 overflow-y-auto space-y-4 p-4 rounded-2xl bg-muted/30 border border-border/50 scroll-smooth"
    >
      {messages.map((message) => (
        <div key={message.id} className="space-y-2">
          {/* Display the chat bubble */}
          <ChatBubble message={message} />

          {/* Show recommendations if AI message has them */}
          {message.type === "ai" && message.recommendations && (
            <div className="space-y-2 mt-2">
              {message.recommendations.map((rec, idx) => (
                <div
                  key={idx}
                  className="p-2 border rounded-lg bg-white shadow-sm"
                >
                  <p className="font-semibold">{rec.title}</p>
                  <p className="text-sm">{rec.description}</p>
                </div>
              ))}
            </div>
          )}

          {/* Feedback card under AI messages */}
          {message.type === "ai" && (
            <div className="mt-2">
              <FeedbackCard messageId={message.id} />
            </div>
          )}
        </div>
      ))}

      {isLoading && <LoadingBubble />}
    </div>
  )
}
