"use client"

import { useEffect, useRef } from "react"

type Node = { x: number; y: number; vx: number; vy: number; r: number; hot: boolean }

/**
 * Campo de ideias: pontos que flutuam como vaga-lumes e se ligam quando ficam próximos.
 * O ponteiro funciona como um "orientador": puxa as ideias em volta e acende as conexões.
 * Com prefers-reduced-motion, desenha um quadro estático.
 */
export function Constellation({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const styles = getComputedStyle(document.documentElement)
    const toRgb = (v: string) => {
      const probe = document.createElement("span")
      probe.style.color = v
      document.body.appendChild(probe)
      const c = getComputedStyle(probe).color
      probe.remove()
      return c
    }
    const papel = toRgb(styles.getPropertyValue("--papel"))
    const urucum = toRgb(styles.getPropertyValue("--urucum"))
    const rio = toRgb(styles.getPropertyValue("--rio"))
    const alpha = (rgb: string, a: number) =>
      rgb.startsWith("rgb(") ? rgb.replace("rgb(", "rgba(").replace(")", `, ${a})`) : rgb

    let w = 0
    let h = 0
    let nodes: Node[] = []
    let raf = 0
    let visible = true
    const pointer = { x: -9999, y: -9999, active: false }
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const seed = () => {
      const count = Math.round(Math.min(140, Math.max(48, (w * h) / 11000)))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.6,
        hot: Math.random() < 0.08,
      }))
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
      if (reduce) draw()
    }

    const link = 130
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 < link * link) {
            const d = Math.sqrt(d2)
            const near =
              pointer.active &&
              Math.hypot(pointer.x - (a.x + b.x) / 2, pointer.y - (a.y + b.y) / 2) < 160
            ctx.strokeStyle = near
              ? alpha(urucum, 0.5 * (1 - d / link))
              : alpha(papel, 0.13 * (1 - d / link))
            ctx.lineWidth = near ? 1.1 : 0.7
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
      for (const n of nodes) {
        ctx.fillStyle = n.hot ? urucum : alpha(n.r > 1.7 ? rio : papel, 0.75)
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.hot ? n.r + 1.2 : n.r, 0, Math.PI * 2)
        ctx.fill()
        if (n.hot) {
          ctx.fillStyle = alpha(urucum, 0.12)
          ctx.beginPath()
          ctx.arc(n.x, n.y, n.r + 7, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const step = () => {
      for (const n of nodes) {
        if (pointer.active) {
          const dx = pointer.x - n.x
          const dy = pointer.y - n.y
          const d = Math.hypot(dx, dy)
          if (d < 200 && d > 1) {
            n.vx += (dx / d) * 0.012
            n.vy += (dy / d) * 0.012
          }
        }
        n.vx *= 0.985
        n.vy *= 0.985
        n.vx += (Math.random() - 0.5) * 0.01
        n.vy += (Math.random() - 0.5) * 0.01
        n.x += n.vx
        n.y += n.vy
        if (n.x < -20) n.x = w + 20
        if (n.x > w + 20) n.x = -20
        if (n.y < -20) n.y = h + 20
        if (n.y > h + 20) n.y = -20
      }
      draw()
      raf = requestAnimationFrame(step)
    }

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.active = pointer.y >= 0 && pointer.y <= rect.height
    }
    const onLeave = () => {
      pointer.active = false
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && !reduce) raf = requestAnimationFrame(step)
    })

    resize()
    window.addEventListener("resize", resize)
    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true })
      document.addEventListener("pointerleave", onLeave)
      io.observe(canvas)
    }

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}
