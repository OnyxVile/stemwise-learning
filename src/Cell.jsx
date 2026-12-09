import { useState } from 'react'
import { organelles } from './data.js'
const shapes = {
  wall: <rect x="20" y="20" width="360" height="260" rx="28" fill="#e7f2d8" stroke="#3b6b2a" strokeWidth="8" />,
  membrane: <rect x="32" y="32" width="336" height="236" rx="22" fill="#f6fbe9" stroke="#7aa65a" strokeWidth="3" />,
  vacuole: <ellipse cx="250" cy="150" rx="85" ry="75" fill="#cfe8f5" stroke="#4a8db3" strokeWidth="2" />,
  nucleus: <circle cx="105" cy="105" r="38" fill="#d9c8ef" stroke="#6a4c93" strokeWidth="2" />,
  chloroplast: <ellipse cx="105" cy="215" rx="34" ry="18" fill="#7fc268" stroke="#2f7d32" strokeWidth="2" />,
  mito: <ellipse cx="190" cy="60" rx="30" ry="13" fill="#f4b183" stroke="#c0592b" strokeWidth="2" />
}
export default function Cell() {
  const [sel, setSel] = useState('nucleus')
  const o = organelles.find(x => x.id === sel)
  return (
    <section className="tool two">
      <svg viewBox="0 0 400 300" role="img" aria-label="Plant cell diagram">
        {organelles.map(p => (
          <g key={p.id} tabIndex="0" role="button" aria-label={p.name} className={'part' + (sel === p.id ? ' on' : '')}
             onClick={() => setSel(p.id)} onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && setSel(p.id)}>{shapes[p.id]}</g>
        ))}
      </svg>
      <div className="panel">
        <h2>{o.name}</h2><p>{o.fn}</p>
        <div className="chips">{organelles.map(p => <button key={p.id} className={sel === p.id ? 'on' : ''} onClick={() => setSel(p.id)}>{p.name}</button>)}</div>
      </div>
    </section>
  )
}
