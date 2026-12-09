import { useState } from 'react'
import { magnitude, direction, add, dot } from './vector.js'
const S = 18, C = 200
const px = (x, y) => [C + x * S, C - y * S]
function Arrow({ v, color, id }) {
  const [x2, y2] = px(v.x, v.y)
  return <g><defs><marker id={id} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill={color} /></marker></defs>
    <line x1={C} y1={C} x2={x2} y2={y2} stroke={color} strokeWidth="3" markerEnd={`url(#${id})`} /></g>
}
export default function VectorTool() {
  const [a, setA] = useState({ x: 3, y: 4 }); const [b, setB] = useState({ x: 2, y: -1 })
  const n = v => (Number.isFinite(v) ? v : 0)
  const f = v => Math.round(v * 100) / 100
  const s = add(a, b)
  const inp = (v, set, k, l) => <label>{l}<input type="number" value={v[k]} onChange={e => set({ ...v, [k]: n(parseFloat(e.target.value)) })} /></label>
  return (
    <section className="tool two">
      <svg viewBox="0 0 400 400" role="img" aria-label="Vector plot">
        <path d="M0 200H400M200 0V400" stroke="#9db3c9" />
        <Arrow v={a} color="#1f6f5c" id="a" /><Arrow v={b} color="#c0592b" id="b" /><Arrow v={s} color="#16213a" id="s" />
      </svg>
      <div className="panel">
        <div className="row">{inp(a, setA, 'x', 'A x')}{inp(a, setA, 'y', 'A y')}</div>
        <div className="row">{inp(b, setB, 'x', 'B x')}{inp(b, setB, 'y', 'B y')}</div>
        <dl>
          <dt>|A|</dt><dd>{f(magnitude(a.x, a.y))}</dd><dt>Direction of A</dt><dd>{f(direction(a.x, a.y))}°</dd>
          <dt>A + B</dt><dd>({f(s.x)}, {f(s.y)}), magnitude {f(magnitude(s.x, s.y))}</dd><dt>A · B</dt><dd>{f(dot(a, b))}</dd>
        </dl>
        <p className="key"><span style={{color:'#1f6f5c'}}>■</span> A <span style={{color:'#c0592b'}}>■</span> B <span>■</span> A + B</p>
      </div>
    </section>
  )
}
