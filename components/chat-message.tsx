"use client"

import { ExternalLink } from "lucide-react"
import { getFavicon } from "@/lib/utils"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  sources?: string[]
  timestamp: Date
}

interface ChatMessageProps {
  message: Message
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.type === "user"

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} animate-in slide-in-from-bottom-2 duration-300`}>
      <div className={`max-w-[80%] ${isUser ? "order-2" : "order-1"}`}>
        <div
          className={`p-4 rounded-2xl backdrop-blur-sm border ${
            isUser
              ? "bg-gradient-to-r from-[#22D3EE]/20 to-[#8B5CF6]/20 border-[#22D3EE]/30 ml-4"
              : "bg-white/5 border-white/10 mr-4"
          }`}
        >
          <div className="prose prose-invert prose-sm max-w-none">
            <div className="whitespace-pre-wrap leading-relaxed">{message.content}</div>
          </div>
        </div>

        {/* Sources */}
        {message.sources && message.sources.length > 0 && (
          <div className="mt-2 mr-4">
            <div className="text-xs text-white/60 mb-2">Sources:</div>
            <div className="flex flex-wrap gap-2">
              {message.sources.map((url, index) => (
                <a
                  key={index}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-xs transition-colors duration-200"
                >
                  <img
                    src={getFavicon(url) || "/placeholder.svg"}
                    alt=""
                    className="w-3 h-3"
                    onError={(e) => {
                      e.currentTarget.style.display = "none"
                    }}
                  />
                  <span className="truncate max-w-[120px]">{new URL(url).hostname}</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              ))}
            </div>
          </div>
        )}

        <div className={`text-xs text-white/40 mt-2 ${isUser ? "text-right mr-4" : "ml-4"}`}>
          {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </div>
      </div>
    </div>
  )
}
