"use client"

import type React from "react"

import { useState } from "react"
import { Send, Smile } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

interface ChatInputProps {
  onSend: (message: string) => void
  disabled?: boolean
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [message, setMessage] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (message.trim() && !disabled) {
      onSend(message.trim())
      setMessage("")
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="relative flex items-end gap-2 p-2 rounded-2xl bg-card border-2 border-border/50 focus-within:border-primary/50 transition-colors shadow-lg">
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe your symptoms..."
          disabled={disabled}
          className="flex-1 min-h-[60px] max-h-[120px] border-0 bg-transparent resize-none focus-visible:ring-0 focus-visible:ring-offset-0 text-base"
        />

        <div className="flex gap-1 pb-2">
          <Button type="button" size="icon" variant="ghost" className="rounded-full hover:bg-muted">
            <Smile className="h-5 w-5 text-muted-foreground" />
          </Button>

          <Button
            type="submit"
            size="icon"
            disabled={!message.trim() || disabled}
            className="rounded-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </form>
  )
}
