interface APIResponse {
  answer: string
  latencyMs: number
}

export async function askNASA(question: string): Promise<APIResponse> {
  const url = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL || "https://luckysoni10.app.n8n.cloud/webhook/nasa-qna"
  const t0 = performance.now()

  console.log("qa_submit", { question: question.substring(0, 100) })

  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 12000) // 12s timeout

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ q: question }),
      signal: controller.signal,
    })

    clearTimeout(timeoutId)

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    const latencyMs = performance.now() - t0

    if (!data || typeof data.answer !== "string") {
      throw new Error("Invalid response format")
    }

    return {
      answer: data.answer,
      latencyMs,
    }
  } catch (error) {
    const latencyMs = performance.now() - t0

    if (error instanceof Error) {
      if (error.name === "AbortError") {
        console.error("qa_error", { type: "timeout", latency: latencyMs })
        throw new Error("Request timed out. Please try again.")
      }
      console.error("qa_error", { type: "network", message: error.message, latency: latencyMs })
      throw error
    }

    console.error("qa_error", { type: "unknown", latency: latencyMs })
    throw new Error("An unexpected error occurred")
  }
}
