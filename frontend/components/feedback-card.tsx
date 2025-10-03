"use client"

import { useState, useEffect } from "react"
import { Star, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

interface FeedbackCardProps {
  messageId: string
}

interface Feedback {
  _id: string
  messageId: string
  rating: number
  comment: string
  timestamp: string
}

export function FeedbackCard({ messageId }: FeedbackCardProps) {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [comment, setComment] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([])

  // Fetch all feedbacks for this messageId
  const fetchFeedbacks = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/feedback")
      if (!res.ok) throw new Error("Failed to fetch feedbacks")
      const data: Feedback[] = await res.json()
      setFeedbacks(data.filter((fb) => fb.messageId === messageId))
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchFeedbacks()
  }, [])

  const handleSubmit = async () => {
    if (rating === 0) return

    try {
      const response = await fetch("http://localhost:5000/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messageId, rating, comment }),
      })

      if (!response.ok) throw new Error("Failed to submit feedback")

      setSubmitted(true)
      setError("")
      setRating(0)
      setComment("")
      fetchFeedbacks() // refresh the list
    } catch (err) {
      console.error(err)
      setError("Oops! Something went wrong. Please try again.")
    }
  }

  if (submitted) {
    return (
      <div className="p-4 rounded-xl bg-success/10 border border-success/30 text-center animate-slide-up">
        <p className="text-sm font-medium text-success">
          Thanks for your feedback! 💚
        </p>
      </div>
    )
  }

  return (
    <div className="p-4 rounded-xl bg-card border border-border/50 space-y-3">
      <p className="text-sm font-medium">Was this helpful?</p>

      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => setRating(star)}
            onMouseEnter={() => setHoveredRating(star)}
            onMouseLeave={() => setHoveredRating(0)}
            className="transition-transform hover:scale-110 active:scale-95"
          >
            <Star
              className={`h-6 w-6 transition-colors ${
                star <= (hoveredRating || rating)
                  ? "fill-warning text-warning"
                  : "text-muted-foreground"
              }`}
            />
          </button>
        ))}
      </div>

      {rating > 0 && (
        <div className="space-y-2 animate-slide-up">
          <Textarea
            placeholder="Any additional comments? (optional)"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="min-h-[80px] rounded-xl resize-none"
          />
          <Button
            onClick={handleSubmit}
            size="sm"
            className="w-full rounded-xl bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
          >
            <Send className="mr-2 h-4 w-4" />
            Submit Feedback
          </Button>
          {error && <p className="text-red-500 text-sm">{error}</p>}
        </div>
      )}

      {/* Display all feedbacks for this message */}
      {feedbacks.length > 0 && (
        <div className="mt-4 space-y-2">
          <h4 className="text-sm font-medium">Recent Feedbacks:</h4>
          {feedbacks.map((fb) => (
            <div
              key={fb._id}
              className="p-2 border border-border rounded-md bg-muted/10"
            >
              <p className="text-sm">
                ⭐ {fb.rating} – {fb.comment || "No comment"}
              </p>
              <p className="text-xs text-muted-foreground">
                {new Date(fb.timestamp).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
