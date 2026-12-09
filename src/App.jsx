import { useState, useEffect } from 'react'
import Home from './Home.jsx'; import Cell from './Cell.jsx'; import Periodic from './Periodic.jsx'; import VectorTool from './VectorTool.jsx'; import Flashcards from './Flashcards.jsx'
const pages = [['home', 'Home', 'Home'], ['cell', 'Cell biology', 'Cell'], ['table', 'Periodic table', 'Elements'], ['vector', 'Vectors', 'Vectors'], ['cards', 'Flashcards', 'Cards']]
const read = () => { const h = location.hash.replace('#/', ''); return pages.some(p => p[0] === h) ? h : 'home' }
export default function App() {
  const [page, setPage] = useState(read)
  useEffect(() => { const f = () => { setPage(read()); scrollTo(0, 0) }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  const go = id => { location.hash = '/' + id }
  const title = pages.find(p => p[0] === page)[1]
  return (
    <>
      <header className="top">
        <button className="brand" onClick={() => go('home')}>STEM Study Bench</button>
        <nav className="nav" aria-label="Main">{pages.map(([id, l, s]) => <button key={id} className={page === id ? 'on' : ''} aria-current={page === id ? 'page' : undefined} onClick={() => go(id)}><span className="long">{l}</span><span className="short">{s}</span></button>)}</nav>
      </header>
      <main>
        {page !== 'home' && <h2 className="ph">{title}</h2>}
        {page === 'home' && <Home go={go} />}{page === 'cell' && <Cell />}{page === 'table' && <Periodic />}{page === 'vector' && <VectorTool />}{page === 'cards' && <Flashcards />}
      </main>
      <footer>A study aid, not a replacement for your textbook or teacher. No accounts, no tracking, no data collected.</footer>
    </>
  )
}
