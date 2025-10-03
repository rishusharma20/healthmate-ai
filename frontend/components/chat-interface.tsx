"use client"

import { useState } from "react"
import { ChatWindow } from "@/components/chat-window"
import { ChatInput } from "@/components/chat-input"
import { SymptomChips } from "@/components/symptom-chips"
import type { Message } from "@/types/chat"

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "ai",
      content:
        "Hi there! 👋 I'm HealthMate AI. Tell me what symptoms you're experiencing, and I'll help guide you to the right care.",
      timestamp: new Date(),
    },
  ])
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = async (content: string) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: `Based on your symptoms of "${content}", here's what I found:`,
        timestamp: new Date(),
        recommendations: [
          {
            type: "home-remedy",
            title: "Home Care",
            description: "Rest, stay hydrated, and monitor your symptoms for 24-48 hours.",
          },
          {
            type: "see-doctor",
            title: "See a Doctor",
            description: "Schedule an appointment if symptoms persist or worsen.",
          },
        ],
      }
      setMessages((prev) => [...prev, aiMessage])
      setIsLoading(false)
    }, 1500)
  }

  const handleSymptomSelect = (symptom: string) => {
    handleSendMessage(symptom)
  }

  return (
    <div className="container max-w-4xl mx-auto px-4 py-6 flex flex-col h-[calc(100vh-8rem)]">
      <div className="mb-4">
        <SymptomChips onSelect={handleSymptomSelect} />
      </div>

      <ChatWindow messages={messages} isLoading={isLoading} />

      <div className="mt-4">
        <ChatInput onSend={handleSendMessage} disabled={isLoading} />
      </div>
    </div>
  )
};