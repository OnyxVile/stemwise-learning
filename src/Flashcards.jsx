import { useState } from 'react'
import { books } from './data.js'
function Pick({ label, items, value, onPick }) {
  return (
    <div className="pick" role="group" aria-label={label}><span className="lbl">{label}</span>
      {items.map(i => <button key={i.id} className={value === i.id ? 'on' : ''} aria-pressed={value === i.id} onClick={() => onPick(i.id)}>{i.label}</button>)}
    </div>
  )
}
function Deck({ cards, label }) {
  const [i, setI] = useState(0), [flip, setFlip] = useState(false), [status, setStatus] = useState({}), [only, setOnly] = useState(false)
  const deck = cards.map((c, k) => ({ c, k })).filter(({ k }) => !only || status[k] !== 'known')
  const cur = deck[Math.min(i, deck.length - 1)]
  const known = cards.filter((_, k) => status[k] === 'known').length
  if (!cur) return <div className="tool"><p>All cards in {label} are marked known.</p><button onClick={() => setOnly(false)}>Show all cards</button></div>
  const mark = s => { setStatus({ ...status, [cur.k]: s }); setFlip(false); setI(i + 1 >= deck.length ? 0 : i + 1) }
  return (
    <div className="tool">
      <p>Card {Math.min(i, deck.length - 1) + 1} of {deck.length}. Known: {known} of {cards.length}.</p>
      <button className={'card' + (flip ? ' back' : '')} onClick={() => setFlip(!flip)} aria-live="polite">{flip ? cur.c[1] : cur.c[0]}</button>
      <p className="hint">Tap the card to flip it.</p>
      <div className="row"><button onClick={() => mark('known')}>I know this</button><button onClick={() => mark('review')}>Needs review</button>
        <button className={only ? 'on' : ''} aria-pressed={only} onClick={() => { setOnly(!only); setI(0); setFlip(false) }}>Only cards to review</button></div>
    </div>
  )
}
export default function Flashcards() {
  const grades = [...new Set(books.map(b => b.grade))]
  const [g, setG] = useState(grades[0]), [bid, setB] = useState(books[0].id), [cid, setC] = useState(books[0].chapters[0].id)
  const gb = books.filter(b => b.grade === g), book = gb.find(b => b.id === bid) || gb[0], ch = book.chapters.find(c => c.id === cid) || book.chapters[0]
  const pickG = x => { const b = books.find(y => y.grade === x); setG(x); setB(b.id); setC(b.chapters[0].id) }
  const pickB = x => { setB(x); setC(books.find(y => y.id === x).chapters[0].id) }
  return (
    <section>
      <Pick label="Grade" items={grades.map(x => ({ id: x, label: 'Grade ' + x }))} value={g} onPick={pickG} />
      <Pick label="Textbook" items={gb.map(b => ({ id: b.id, label: b.title }))} value={book.id} onPick={pickB} />
      <Pick label="Chapter" items={book.chapters.map(c => ({ id: c.id, label: c.title }))} value={ch.id} onPick={setC} />
      <Deck key={book.id + ch.id} cards={ch.cards} label={ch.title} />
    </section>
  )
}
