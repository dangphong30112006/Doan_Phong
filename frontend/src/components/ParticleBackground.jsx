import { useEffect, useRef } from 'react'

// Animated floating particles in background - pure CSS/Canvas, no Three.js needed
export default function ParticleBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let particles = []

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Create particles
    for (let i = 0; i < 80; i++) {
      particles.push({
        x:    Math.random() * canvas.width,
        y:    Math.random() * canvas.height,
        r:    Math.random() * 2 + 0.5,
        dx:   (Math.random() - 0.5) * 0.4,
        dy:   (Math.random() - 0.5) * 0.4,
        // color cycle pink → purple → gold
        hue:  Math.random() > 0.5 ? 320 : (Math.random() > 0.5 ? 270 : 45),
        alpha: Math.random() * 0.5 + 0.2,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.02 + 0.01,
      })
    }

    // Mouse parallax
    let mouse = { x: canvas.width / 2, y: canvas.height / 2 }
    window.addEventListener('mousemove', e => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    })

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach(p => {
        p.pulse += p.pulseSpeed
        const alpha = p.alpha + Math.sin(p.pulse) * 0.15

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r + Math.sin(p.pulse) * 0.5, 0, Math.PI * 2)

        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3)
        gradient.addColorStop(0, `hsla(${p.hue}, 90%, 70%, ${alpha})`)
        gradient.addColorStop(1, `hsla(${p.hue}, 90%, 70%, 0)`)

        ctx.fillStyle = gradient
        ctx.fill()

        // Gentle mouse repulsion
        const dx = mouse.x - p.x
        const dy = mouse.y - p.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 150) {
          p.x -= (dx / dist) * 0.5
          p.y -= (dy / dist) * 0.5
        }

        p.x += p.dx
        p.y += p.dy

        // Wrap around
        if (p.x < -10)              p.x = canvas.width + 10
        if (p.x > canvas.width + 10)  p.x = -10
        if (p.y < -10)              p.y = canvas.height + 10
        if (p.y > canvas.height + 10) p.y = -10
      })

      // Draw subtle connecting lines
      particles.forEach((p, i) => {
        for (let j = i + 1; j < particles.length; j++) {
          const q   = particles[j]
          const dx  = p.x - q.x
          const dy  = p.y - q.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 100) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(236, 72, 153, ${0.08 * (1 - dist / 100)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      })

      animId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  )
}
