"use client"

export function LoadingMessage() {
  return (
    <div className="flex justify-start animate-in slide-in-from-bottom-2 duration-300">
      <div className="max-w-[80%] mr-4">
        <div className="p-4 rounded-2xl backdrop-blur-sm border bg-white/5 border-white/10">
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-[#22D3EE] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
              <div className="w-2 h-2 bg-[#8B5CF6] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
              <div className="w-2 h-2 bg-[#A3E635] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
            <span className="text-sm text-white/60">NASA is thinking...</span>
          </div>
        </div>
      </div>
    </div>
  )
}
