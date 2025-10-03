"use client"

import { useState } from "react"
import { LandingPage } from "@/components/landing-page"
import { ChatInterface } from "@/components/chat-interface"
import ShaderBackground from "@/components/ui/shader-background"

export default function Home() {
  const [showChat, setShowChat] = useState(false)

  return (
    <div className="min-h-screen">
      <main className="relative min-h-screen">
        <ShaderBackground />
        {!showChat ? <LandingPage onStartChat={() => setShowChat(true)} /> : <ChatInterface />}
      </main>
    </div>
  )
}
