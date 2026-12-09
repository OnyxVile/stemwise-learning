import { useState, useEffect } from 'react'
import { elements } from './elements.js'
import Atom3D from './Atom3D.jsx'
const cats = [...new Set(elements.map(e => e.category))]
const slug = c => c.replace(/ /g, '-')
export default function Periodic() {
  const [q, setQ] = useState(''), [cat, setCat] = useState(null), [sel, setSel] = useState(null)
  const ql = q.trim().toLowerCase()
  const match = e => (!cat || e.category === cat) && (!ql || `${e.name} ${e.symbol} ${e.z}`.toLowerCase().includes(ql))
  useEffect(() => {
    if (!sel) return
    const k = e => e.key === 'Escape' && setSel(null)
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [sel])
  const go = d => setSel(elements[(sel.z - 1 + d + 118) % 118])
  return (
    <section>
      <input className="search" aria-label="Search elements" placeholder="Search by name, symbol or number" value={q} onChange={e => setQ(e.target.value)} />
      <div className="chips">{cats.map(c => <button key={c} className={`chip c-${slug(c)}${cat === c ? ' sel' : ''}`} aria-pressed={cat === c} onClick={() => setCat(cat === c ? null : c)}>{c}</button>)}</div>
      <p className="hint">Tap an element to see its 3D atom. Scroll sideways to see the whole table.</p>
      <div className="scroll"><div className="pt">
        {elements.map(e => (
          <button key={e.z} className={`el c-${slug(e.category)}${match(e) ? '' : ' dim'}`} style={{ gridRow: e.row, gridColumn: e.col }}
            aria-label={`${e.name}, atomic number ${e.z}`} onClick={() => setSel(e)}><small>{e.z}</small><b>{e.symbol}</b></button>))}
        <div className="el ph" style={{ gridRow: 6, gridColumn: 3 }}>57–71</div>
        <div className="el ph" style={{ gridRow: 7, gridColumn: 3 }}>89–103</div>
      </div></div>
      {sel && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={sel.name} onClick={e => e.target === e.currentTarget && setSel(null)}>
          <div className="sheet">
            <div className="stage"><Atom3D shells={sel.shells} z={sel.z} name={sel.name} /><p>Drag to turn the atom. Blue dots are electrons, the red centre is the nucleus.</p></div>
            <div className="info">
              <h2>{sel.name} <span>({sel.symbol})</span></h2>
              <dl>
                <dt>Atomic number</dt><dd>{sel.z}</dd>
                <dt>Atomic mass</dt><dd>{sel.unstable ? `(${sel.mass})` : sel.mass}</dd>
                <dt>Group</dt><dd>{sel.group ?? 'f-block'}</dd>
                <dt>Period</dt><dd>{sel.period}</dd>
                <dt>Category</dt><dd>{sel.category}</dd>
                <dt>Electrons per shell</dt><dd>{sel.shells.join(', ')}</dd>
                <dt>Neutrons (common)</dt><dd>about {Math.round(sel.mass) - sel.z}</dd>
              </dl>
              <div className="row"><button onClick={() => go(-1)}>Previous</button><button onClick={() => go(1)}>Next</button><button className="on" onClick={() => setSel(null)}>Close</button></div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
