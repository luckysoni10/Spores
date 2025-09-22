"use client"

import { Rocket, Dna, Microscope, Satellite } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EmptyStateProps {
  onSuggestionClick: (suggestion: string) => void
}

const suggestions = [
  {
    icon: Rocket,
    text: "How do plants grow in microgravity?",
    color: "text-[#22D3EE]",
  },
  {
    icon: Dna,
    text: "Latest Space Biology research updates",
    color: "text-[#8B5CF6]",
  },
  {
    icon: Microscope,
    text: "What is the OSDR database?",
    color: "text-[#A3E635]",
  },
  {
    icon: Satellite,
    text: "Veggie vs APH experiments comparison",
    color: "text-[#22D3EE]",
  },
]

export function EmptyState({ onSuggestionClick }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center space-y-8 p-8">
      <div className="space-y-4">
        <div className="w-16 h-16 mx-auto bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6] rounded-full flex items-center justify-center">
          <Rocket className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold font-space-grotesk bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6] bg-clip-text text-transparent">
          Welcome to NASA Space Bio Chat
        </h2>
        <p className="text-white/60 max-w-md leading-relaxed">
          Ask questions about NASA's space biology research, from plant experiments to understanding life in
          microgravity environments.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl">
        {suggestions.map((suggestion, index) => {
          const Icon = suggestion.icon
          return (
            <Button
              key={index}
              variant="outline"
              onClick={() => onSuggestionClick(suggestion.text)}
              className="h-auto p-4 bg-white/5 border-white/20 hover:bg-white/10 hover:border-white/30 text-left justify-start transition-all duration-200 hover:scale-105"
            >
              <Icon className={`w-5 h-5 mr-3 ${suggestion.color}`} />
              <span className="text-white/80">{suggestion.text}</span>
            </Button>
          )
        })}
      </div>
    </div>
  )
}
