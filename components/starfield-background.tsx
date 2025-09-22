"use client"

import { useEffect, useRef } from "react"

interface Star {
  x: number
  y: number
  z: number
  prevX: number
  prevY: number
}

export function StarfieldBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const starsRef = useRef<Star[]>([])
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (typeof window === "undefined") return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const initStars = () => {
      const numStars = Math.min(800, Math.floor((canvas.width * canvas.height) / 2000))
      starsRef.current = []

      for (let i = 0; i < numStars; i++) {
        starsRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          z: Math.random() * 1000,
          prevX: 0,
          prevY: 0,
        })
      }
    }

    const animate = () => {
      ctx.fillStyle = "rgba(3, 6, 20, 0.1)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const centerX = canvas.width / 2
      const centerY = canvas.height / 2
      const speed = 2

      starsRef.current.forEach((star) => {
        star.prevX = star.x
        star.prevY = star.y

        star.z -= speed
        if (star.z <= 0) {
          star.x = Math.random() * canvas.width
          star.y = Math.random() * canvas.height
          star.z = 1000
        }

        const x = (star.x - centerX) * (1000 / star.z) + centerX
        const y = (star.y - centerY) * (1000 / star.z) + centerY

        if (x >= 0 && x <= canvas.width && y >= 0 && y <= canvas.height) {
          const size = (1000 - star.z) / 1000
          const opacity = Math.min(1, size * 2)

          // Add subtle color variation
          const hue = (star.z / 1000) * 60 + 180 // Blue to cyan range
          ctx.fillStyle = `hsla(${hue}, 70%, 70%, ${opacity})`

          ctx.beginPath()
          ctx.arc(x, y, size * 2, 0, Math.PI * 2)
          ctx.fill()

          // Draw trail for faster stars
          if (size > 0.5) {
            ctx.strokeStyle = `hsla(${hue}, 70%, 70%, ${opacity * 0.3})`
            ctx.lineWidth = size
            ctx.beginPath()
            ctx.moveTo(star.prevX, star.prevY)
            ctx.lineTo(x, y)
            ctx.stroke()
          }
        }
      })

      // Add subtle aurora effect
      const gradient = ctx.createRadialGradient(
        mouseRef.current.x,
        mouseRef.current.y,
        0,
        mouseRef.current.x,
        mouseRef.current.y,
        300,
      )
      gradient.addColorStop(0, "rgba(34, 211, 238, 0.05)")
      gradient.addColorStop(0.5, "rgba(139, 92, 246, 0.02)")
      gradient.addColorStop(1, "rgba(163, 230, 53, 0.01)")

      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      animationRef.current = requestAnimationFrame(animate)
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX
      mouseRef.current.y = e.clientY
    }

    const handleResize = () => {
      resizeCanvas()
      initStars()
    }

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    resizeCanvas()
    initStars()

    if (!prefersReducedMotion) {
      animate()
      window.addEventListener("mousemove", handleMouseMove)
    }

    window.addEventListener("resize", handleResize)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }} />
}
