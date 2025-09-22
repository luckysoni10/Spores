"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Send, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { StarfieldBackground } from "@/components/starfield-background"
import { ChatMessage } from "@/components/chat-message"
import { LoadingMessage } from "@/components/loading-message"
import { EmptyState } from "@/components/empty-state"
import { RightPanelToggle } from "@/components/right-panel-toggle"
import { askNASA } from "@/lib/api"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  sources?: string[]
  timestamp: Date
}

export default function HomePage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isInfoPanelOpen, setIsInfoPanelOpen] = useState(true)
  const [isMounted, setIsMounted] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (typeof window === "undefined") return

    const handleResize = () => {
      const isMobile = window.innerWidth <= 768
      setIsInfoPanelOpen(!isMobile)
    }

    handleResize()

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    if (typeof window === "undefined") return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && window.innerWidth <= 768 && isInfoPanelOpen) {
        setIsInfoPanelOpen(false)
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [isInfoPanelOpen])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)
    setError(null)

    try {
      const { answer, latencyMs } = await askNASA(input.trim())

      const sources = parseSources(answer)
      const cleanAnswer = answer.replace(/\n\nSources:\n[\s\S]*$/, "").trim()

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: cleanAnswer,
        sources: sources.length > 0 ? sources : undefined,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])

      console.log("qa_success", { latency: latencyMs, chars: answer.length })
    } catch (err) {
      console.error("qa_error", err)
      setError("We couldn't fetch NASA context right now. Please retry.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
      e.preventDefault()
      handleSubmit(e as any)
    }
  }

  const handleNewChat = () => {
    setMessages([])
    setError(null)
    textareaRef.current?.focus()
  }

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion)
    textareaRef.current?.focus()
  }

  const handleRetry = () => {
    setError(null)
    if (messages.length > 0) {
      const lastUserMessage = messages[messages.length - 1]
      if (lastUserMessage.type === "user") {
        setInput(lastUserMessage.content)
      }
    }
  }

  const handleInfoPanelToggle = () => {
    setIsInfoPanelOpen(!isInfoPanelOpen)

    const announcement = !isInfoPanelOpen ? "Info panel expanded" : "Info panel collapsed"
    const ariaLive = document.getElementById("panel-announcer")
    if (ariaLive) {
      ariaLive.textContent = announcement
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#030614] to-[#0B1433] text-white/92 relative overflow-hidden">
      <StarfieldBackground />

      <div id="panel-announcer" aria-live="polite" className="sr-only" />

      <div className="relative z-10 flex flex-col h-screen">
        <header className="flex items-center justify-between p-4 border-b border-white/10 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="text-xl font-bold font-space-grotesk">NASA Space Bio Chat</div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-[#22D3EE] rounded-full animate-pulse" />
              <span className="text-xs text-white/60">LIVE</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <RightPanelToggle isOpen={isInfoPanelOpen} onToggle={handleInfoPanelToggle} />
            <Button
              onClick={handleNewChat}
              variant="outline"
              size="sm"
              className="border-white/20 bg-white/5 hover:bg-white/10 text-white"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              New Chat
            </Button>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          <div
            className={cn(
              "flex flex-col ease-in-out",
              "motion-safe:transition-all motion-safe:duration-[250ms]",
              "motion-reduce:transition-none",
              isInfoPanelOpen ? "w-full md:w-[70%]" : "w-full",
            )}
          >
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 ? (
                <EmptyState onSuggestionClick={handleSuggestionClick} />
              ) : (
                <>
                  {messages.map((message) => (
                    <ChatMessage key={message.id} message={message} />
                  ))}
                  {isLoading && <LoadingMessage />}
                </>
              )}
              <div ref={messagesEndRef} />
            </div>

            {error && (
              <div className="mx-4 mb-2 p-3 bg-red-500/20 border border-red-500/30 rounded-lg backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <span className="text-sm">{error}</span>
                  <Button
                    onClick={handleRetry}
                    size="sm"
                    variant="outline"
                    className="border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-white"
                  >
                    Retry
                  </Button>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="p-4 border-t border-white/10 backdrop-blur-sm">
              <div className="relative">
                <Textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask NASA Space Biology…"
                  className={cn(
                    "min-h-[60px] max-h-[200px] resize-none pr-12",
                    "bg-white/5 border-white/20 text-white placeholder:text-white/40",
                    "focus:border-[#22D3EE]/50 focus:ring-[#22D3EE]/20",
                  )}
                  disabled={isLoading}
                />
                <Button
                  type="submit"
                  size="sm"
                  disabled={!input.trim() || isLoading}
                  className={cn(
                    "absolute right-2 bottom-2 w-8 h-8 p-0",
                    "bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6]",
                    "hover:from-[#22D3EE]/80 hover:to-[#8B5CF6]/80",
                    "disabled:opacity-50 disabled:cursor-not-allowed",
                    "transition-all duration-200 hover:scale-105",
                  )}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <div className="mt-2 text-xs text-white/40">Press Enter to send, Ctrl+Enter for new line</div>
            </form>
          </div>

          <div
            id="info-panel"
            className={cn(
              "border-l border-white/10 backdrop-blur-sm overflow-hidden",
              "ease-in-out motion-safe:transition-all motion-safe:duration-[250ms]",
              "motion-reduce:transition-none",
              "lg:relative lg:block",
              "md:relative md:bg-transparent",
              "absolute right-0 top-0 h-full z-20 bg-[#030614]/95 md:bg-transparent",
              isInfoPanelOpen ? "w-[80%] md:w-[30%] opacity-100" : "w-0 opacity-0",
              !isMounted && "opacity-0",
            )}
            aria-hidden={!isInfoPanelOpen}
          >
            <div
              className={cn("p-4 w-80 lg:w-full", !isInfoPanelOpen && "pointer-events-none")}
              tabIndex={isInfoPanelOpen ? 0 : -1}
            >
              <div className="space-y-4">
                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <h3 className="font-semibold text-[#22D3EE] mb-2">About NASA Space Biology</h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    Explore NASA's space biology research, from plant growth in microgravity to understanding how life
                    adapts to the space environment.
                  </p>
                </div>

                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <h3 className="font-semibold text-[#8B5CF6] mb-2">Research Areas</h3>
                  <ul className="text-sm text-white/70 space-y-1">
                    <li>• Plant Biology in Space</li>
                    <li>• Microbiology & Astrobiology</li>
                    <li>• Human Adaptation</li>
                    <li>• Radiation Biology</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function parseSources(answer: string): string[] {
  const sourcesMatch = answer.match(/\n\nSources:\n([\s\S]*)$/i)
  if (!sourcesMatch) return []

  const sourcesText = sourcesMatch[1]
  const urls = sourcesText
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.match(/^https?:\/\//))

  return urls
}
