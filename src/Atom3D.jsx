import { useEffect, useRef } from 'react'
const rotX = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c] }
const rotY = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c] }
// Bohr-style 3D atom drawn on a canvas. Drag (mouse or finger) to rotate.
export default function Atom3D({ shells, z, name }) {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext('2d'), dpr = window.devicePixelRatio || 1
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    let rx = 0.45, ry = 0.6, t = 0, raf, drag = null
    const n = shells.length
    const R = i => (n === 1 ? 0.7 : 0.24 + (0.76 * i) / (n - 1))
    const onRing = (i, th) => rotY(rotX([R(i) * Math.cos(th), R(i) * Math.sin(th), 0], i * 0.8 + 0.3), i * 1.25)
    const draw = () => {
      const w = Math.round(cv.clientWidth * dpr)
      if (w && cv.width !== w) { cv.width = w; cv.height = w }
      const S = w * 0.44, C = w / 2
      ctx.clearRect(0, 0, w, w)
      const proj = p => { const [x, y, d] = rotX(rotY(p, ry), rx), k = 1 / (1 + d * 0.25); return [C + x * S * k, C + y * S * k, d, k] }
      ctx.lineWidth = Math.max(1, dpr); ctx.strokeStyle = 'rgba(160,185,220,.45)'
      for (let i = 0; i < n; i++) {
        ctx.beginPath()
        for (let a = 0; a <= 64; a++) { const [x, y] = proj(onRing(i, (a / 64) * 2 * Math.PI)); a ? ctx.lineTo(x, y) : ctx.moveTo(x, y) }
        ctx.stroke()
      }
      const items = [{ p: [0, 0, 0], r: 0.07 + 0.07 * Math.cbrt(z / 118), nuc: true }]
      shells.forEach((c, i) => { for (let k = 0; k < c; k++) items.push({ p: onRing(i, (k / c) * 2 * Math.PI + t * (1.4 / (i + 1))), r: Math.min(0.03, (2.2 * R(i)) / c) }) })
      items.map(it => ({ ...it, q: proj(it.p) })).sort((a, b) => b.q[2] - a.q[2]).forEach(it => {
        const [x, y, , k] = it.q, r = it.r * S * k, g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r)
        g.addColorStop(0, it.nuc ? '#ffd0c0' : '#bfe9ff'); g.addColorStop(1, it.nuc ? '#d23b2a' : '#1e88e5')
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill()
      })
      if (!calm) t += 0.02
      raf = requestAnimationFrame(draw)
    }
    const down = e => { drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId) }
    const move = e => { if (!drag) return; ry += (e.clientX - drag[0]) * 0.01; rx += (e.clientY - drag[1]) * 0.01; drag = [e.clientX, e.clientY] }
    const up = () => { drag = null }
    cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', move); cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up)
    draw()
    return () => { cancelAnimationFrame(raf); cv.removeEventListener('pointerdown', down); cv.removeEventListener('pointermove', move); cv.removeEventListener('pointerup', up); cv.removeEventListener('pointercancel', up) }
  }, [shells, z])
  return <canvas ref={ref} className="atom" role="img" aria-label={`3D model of ${name}: ${shells.join(', ')} electrons per shell. Drag to rotate.`} />
}
