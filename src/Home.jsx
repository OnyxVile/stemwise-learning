import Atom3D from './Atom3D.jsx'
import { elements } from './elements.js'
const tools = [
  ['cell', 'Cell biology', 'Tap a part of a plant cell to see what it does.'],
  ['table', 'Periodic table', 'All 118 elements. Tap one to spin its atom in 3D.'],
  ['vector', 'Vectors', 'Type x and y to see the arrow, its magnitude and direction.'],
  ['cards', 'Flashcards', 'Pick your grade, book and chapter, then flip through key terms.']
]
const c = elements[5]
export default function Home({ go }) {
  return (
    <>
      <section className="hero">
        <div>
          <h1>See it. Spin it. Remember it.</h1>
          <p className="lead">Four free study tools for your science and maths lessons: cells, the periodic table, vectors and flashcards. Works on your phone, with no account.</p>
          <div className="row"><button className="on big" onClick={() => go('table')}>Explore the periodic table</button><button className="big" onClick={() => go('cards')}>Start flashcards</button></div>
        </div>
        <div className="stage"><Atom3D shells={c.shells} z={c.z} name={c.name} /><p>Carbon has {c.z} electrons. Drag to turn it.</p></div>
      </section>
      <h2>Pick a tool</h2>
      <div className="tools">{tools.map(([id, t, d]) => <button key={id} className="tcard" onClick={() => go(id)}><h3>{t}</h3><span>{d}</span></button>)}</div>
    </>
  )
}
