"use client"

import { useState } from "react"
import { Star } from "lucide-react"
import axios from "axios"
import { toast } from "sonner"

type Props = {
  donationId: string
  userId: string
  onRated?: () => void
}

export function InlineRating({ donationId, userId, onRated }: Props) {
  const [hovered, setHovered] = useState<number | null>(null)
  const [selected, setSelected] = useState<number>(0)

  const rate = async (value: number) => {
    try {
      await axios.post("/api/ratings", {
        donationId,
        userId,
        value,
      })
      setSelected(value)
      toast.success("Thanks for your rating!")
      onRated && onRated()
    } catch (err) {
      console.error("Error rating donation:", err)
      toast.error("Failed to submit rating.")
    }
  }

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => {
        const starValue = i + 1
        return (
          <Star
            key={i}
            onClick={() => rate(starValue)}
            onMouseEnter={() => setHovered(starValue)}
            onMouseLeave={() => setHovered(null)}
            className={`w-4 h-4 cursor-pointer transition ${
              starValue <= (hovered ?? selected) ? "text-yellow-500" : "text-gray-300"
            }`}
            fill={starValue <= (hovered ?? selected) ? "currentColor" : "none"}
          />
        )
      })}
    </div>
  )
}
