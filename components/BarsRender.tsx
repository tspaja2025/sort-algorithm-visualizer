"use client"

import { CONFIG } from "@/lib/algorithms/sort-utils"
import { useEffect, useRef } from "react"

interface BarsRenderProps {
  /** The live array — mutated in place by the sort. */
  array: number[]
  /** Set of currently accessed indices. Read on every frame. */
  accessRef: React.MutableRefObject<ReadonlySet<number>>
  spaceWidth?: number
  transitionSpeed?: number
}

interface ColorScheme {
  accessed: string
  sorted: string
  default: string
  grid: string
}

function readColors(): ColorScheme {
  const isDark = document.documentElement.classList.contains("dark")
  return isDark
    ? { accessed: "#f43f5e", sorted: "#10b981", default: "#1e293b", grid: "#374151" }
    : { accessed: "#f87171", sorted: "#34d399", default: "#cbd5e1", grid: "#e5e7eb" }
}

export function BarsRender({
  array,
  accessRef,
  spaceWidth = CONFIG.transitions.spaceWidth,
  transitionSpeed = CONFIG.transitions.speed,
}: BarsRenderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const heightsRef = useRef<number[]>([])
  const colorsRef = useRef<ColorScheme>(readColors())
  const arrayRef = useRef(array)
  const prevAccessedRef = useRef<ReadonlySet<number>>(new Set())

  // Keep the ref in sync without restarting the RAF loop.
  // eslint-disable-next-line
  arrayRef.current = array

  // Re-read colors when the theme changes (cheap polling once per second).
  useEffect(() => {
    const id = setInterval(() => {
      colorsRef.current = readColors()
    }, 1000)
    return () => clearInterval(id)
  }, [])

  // Resize + truncate heights when array length changes.
  useEffect(() => {
    const arr = arrayRef.current
    if (heightsRef.current.length !== arr.length) {
      heightsRef.current = arr.map(() => 0)
    }
  }, [array.length])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let raf = 0

    const draw = () => {
      const arr = arrayRef.current
      // eslint-disable-next-line
      const access = accessRef.current
      const colors = colorsRef.current
      const count = arr.length

      if (canvas.width !== canvas.clientWidth) canvas.width = canvas.clientWidth
      if (canvas.height !== canvas.clientHeight) canvas.height = canvas.clientHeight
      const { width, height } = canvas

      ctx.clearRect(0, 0, width, height)

      const density = Math.min(Math.max(count, 10), 1024) / 1024
      const gridLines = Math.round(10 + 10 * density)
      const barWidth = Math.max(
        (width - (count - 1) * spaceWidth * (1 + density * 2)) / count,
        1,
      )
      const step = height / count
      const accessed = accessRef.current

      // Grid
      ctx.strokeStyle = colors.grid
      ctx.lineWidth = 0.5
      for (let i = 0; i <= gridLines; i++) {
        const y = (i / gridLines) * height
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }

      // Bars
      const eased = 1 - Math.pow(1 - transitionSpeed, 3)
      for (let i = 0; i < count; i++) {
        const v = arr[i]
        const target = step * v
        const current = heightsRef.current[i] ?? 0
        const nh = current + (target - current) * eased
        heightsRef.current[i] = nh

        const isAccess = accessed.has(i)
        let fill: string | CanvasGradient
        if (isAccess) {
          fill = colors.accessed
          ctx.shadowColor = "rgba(255, 75, 75, 0.6)"
          ctx.shadowBlur = 10 - density * 6 + 5
        } else if (i === v - 1) {
          fill = colors.sorted
          ctx.shadowBlur = 0
        } else {
          const hue = (v / count) * 240
          const g = ctx.createLinearGradient(0, height - nh, 0, height)
          g.addColorStop(0, `hsl(${hue}, ${80 - density * 30}%, ${65 - density * 10}%)`)
          g.addColorStop(1, `hsl(${hue}, ${80 - density * 30}%, ${50 - density * 10}%)`)
          fill = g
          ctx.shadowBlur = 0
        }

        const x = i * (barWidth + spaceWidth * (1 + density * 2))
        const y = height - nh
        const radius = Math.max(1, barWidth * 0.3)
        ctx.fillStyle = fill
        ctx.beginPath()
        ctx.roundRect(x, y, barWidth, nh, radius)
        ctx.fill()
      }
      ctx.shadowBlur = 0

      // Track for pulse falloff — no need to mutate the set
      prevAccessedRef.current = accessed

      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [accessRef, spaceWidth, transitionSpeed])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full rounded-lg bg-transparent select-none"
    />
  )
}
