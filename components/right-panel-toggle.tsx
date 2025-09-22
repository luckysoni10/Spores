"use client"

import type React from "react"
import { Info } from "lucide-react"
import { Button } from "@/components/ui/button"

interface RightPanelToggleProps {
  isOpen: boolean
  onToggle: () => void
}

export function RightPanelToggle({ isOpen, onToggle }: RightPanelToggleProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      onToggle()
    }
  }

  return (
    <Button
      onClick={onToggle}
      onKeyDown={handleKeyDown}
      variant="outline"
      size="sm"
      className="border-white/20 bg-white/5 hover:bg-white/10 text-white"
      aria-label="Toggle info panel"
      aria-controls="info-panel"
      aria-expanded={isOpen}
    >
      <Info className="w-4 h-4 mr-2" />
      Info
    </Button>
  )
}
