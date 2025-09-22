import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function parseSources(answer: string): string[] {
  // Look for "Sources:" at the end of the answer (case-sensitive)
  const sourcesMatch = answer.match(/\n\nSources:\n([\s\S]*)$/i)
  if (!sourcesMatch) return []

  const sourcesText = sourcesMatch[1]
  const urls = sourcesText
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.match(/^https?:\/\//))
    .filter((url) => {
      try {
        new URL(url)
        return true
      } catch {
        return false
      }
    })

  return urls
}

export function getFavicon(url: string): string {
  try {
    const domain = new URL(url).hostname
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=32`
  } catch {
    return `https://www.google.com/s2/favicons?domain=nasa.gov&sz=32`
  }
}
