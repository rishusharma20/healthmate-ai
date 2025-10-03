export interface Message {
  id: string
  type: "user" | "ai"
  content: string
  timestamp: Date
  recommendations?: Recommendation[]
}

export interface Recommendation {
  type: "home-remedy" | "see-doctor" | "emergency"
  title: string
  description: string
}
