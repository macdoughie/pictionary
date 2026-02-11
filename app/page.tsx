"use client"
import React, { useEffect, useMemo, useState } from 'react'
import { ALL_WORDS, TOTAL_WORDS, WORDS_BY_CATEGORY } from '../lib/words'
import { Deck } from '../lib/deck'
import { loadUsedByTeam, saveUsedByTeam, resetTeamUsed, categoriesList } from '../lib/game'
const TEAM_COLORS = ['#2563eb', '#ef4444', '#10b981', '#f59e0b']

export default function Page() {
  const [deck, setDeck] = useState<Deck | null>(null)
  const [currentIndex, setCurrentIndex] = useState<number | null>(null)
  const [hidden, setHidden] = useState<boolean>(true)
  const [usedByTeam, setUsedByTeam] = useState<Record<number, string[]>>({})
  const [teamCount, setTeamCount] = useState<number>(2)
  const [selectedByTeam, setSelectedByTeam] = useState<Record<number, string | null>>({})
  const [currentTeam, setCurrentTeam] = useState<number>(1)
  const [started, setStarted] = useState<boolean>(false)

  useEffect(() => {
    const d = new Deck(TOTAL_WORDS)
    setDeck(d)
    const next = d.peekNext()
    setCurrentIndex(next ?? null)
    // load used categories (per team) and team count from localStorage
    try {
      setUsedByTeam(loadUsedByTeam())
    } catch {}
    try {
      const t = localStorage.getItem('pictionary_team_count')
      if (t) setTeamCount(Number(t) || 1)
    } catch {}
    try {
      const ct = localStorage.getItem('pictionary_current_team')
      if (ct) setCurrentTeam(Number(ct) || 1)
    } catch {}
    try {
      const s = localStorage.getItem('pictionary_started')
      if (s) setStarted(s === '1')
    } catch {}
    try {
      const sel = localStorage.getItem('pictionary_selected_by_team_v1')
      if (sel) setSelectedByTeam(JSON.parse(sel))
    } catch {}
  }, [])

  const remaining = useMemo(() => deck?.remaining() ?? 0, [deck, currentIndex])

  function newWord() {
    if (!deck) return
    if (!started) {
      alert('Starta spelet genom att välja antal lag och klicka "Start spel"')
      return
    }
    let idx: number | null = null
    const teamSelected = selectedByTeam[currentTeam] ?? null
    if (teamSelected) {
      idx = deck.drawMatching((i) => ALL_WORDS[i].category === teamSelected)
    } else {
      idx = deck.draw()
    }
    if (idx === null) {
      setCurrentIndex(null)
      return
    }
    setCurrentIndex(idx)
    setHidden(false)
    // mark category used for current team (if category was selected)
    const cat = ALL_WORDS[idx].category
    if (teamSelected) {
      setUsedByTeam((prev) => {
        const cur = prev[currentTeam] ?? []
        if (cur.includes(cat)) return prev
        const nextCur = [...cur, cat]
        const next = { ...prev, [currentTeam]: nextCur }
        // if team used all categories, reset only that team's used list
        const totalCats = Object.keys(WORDS_BY_CATEGORY).length
        if (nextCur.length >= totalCats) {
          const cleared = { ...next, [currentTeam]: [] }
          try { saveUsedByTeam(cleared) } catch {}
          return cleared
        }
        try { saveUsedByTeam(next) } catch {}
        return next
      })
    }
    // keep team-specific selection in memory (do not clear)
    // advance team
    const nextTeam = (currentTeam % teamCount) + 1
    setCurrentTeam(nextTeam)
    try { localStorage.setItem('pictionary_current_team', String(nextTeam)) } catch {}
  }

  function startGame() {
    setStarted(true)
    setCurrentTeam(1)
    setCurrentIndex(null)
    setHidden(true)
    try { localStorage.setItem('pictionary_started', '1') } catch {}
    try { localStorage.setItem('pictionary_team_count', String(teamCount)) } catch {}
    // reset deck and used categories when starting new game
    if (deck) {
      deck.reset()
      setDeck(new Deck(TOTAL_WORDS))
      const next = deck.peekNext()
      setCurrentIndex(next ?? null)
    }
    setUsedByTeam({})
    setSelectedByTeam({})
    try { saveUsedByTeam({}) } catch {}
    try { localStorage.removeItem('pictionary_selected_by_team_v1') } catch {}
  }

  function selectCategory(cat: string) {
    const teamUsed = usedByTeam[currentTeam] ?? []
    if (teamUsed.includes(cat)) return
    setSelectedByTeam((prev) => {
      const next = { ...prev, [currentTeam]: cat }
      try { localStorage.setItem('pictionary_selected_by_team_v1', JSON.stringify(next)) } catch {}
      return next
    })
  }

  function resetDeck() {
    if (!deck) return
    deck.reset()
    const next = deck.peekNext()
    setCurrentIndex(next ?? null)
    setHidden(true)
    // force re-render
    setDeck(new Deck(TOTAL_WORDS))
    setUsedByTeam({})
    try { saveUsedByTeam({}) } catch {}
    setStarted(false)
    setCurrentTeam(1)
    setSelectedByTeam({})
    try { localStorage.removeItem('pictionary_started') } catch {}
    try { localStorage.removeItem('pictionary_selected_by_team_v1') } catch {}
  }

  function setTeams(n: number) {
    setTeamCount(n)
    try { localStorage.setItem('pictionary_team_count', String(n)) } catch {}
  }

  const wordText = currentIndex !== null ? ALL_WORDS[currentIndex].word : 'Inga ord kvar — återställ lek'
  const categoryText = currentIndex !== null ? ALL_WORDS[currentIndex].category : ''

  return (
    <div>
      <div className="card">
        <div className="muted">Välj antal lag och starta spelet</div>
        <div style={{ height: 8 }} />
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
          <select value={teamCount} onChange={(e) => setTeams(Number(e.target.value))} className="small">
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={3}>3</option>
            <option value={4}>4</option>
          </select>
          <button className="btn" onClick={startGame}>Starta spel</button>
        </div>
        <div style={{ height: 8 }} />
        <div className="muted">Spelet är: {started ? 'Pågående' : 'Inte startat'}</div>
      </div>

      <div className="card">
        <div style={{ textAlign: 'center' }}>
          <div className="team-row">
            <div className="muted">Aktivt lag:</div>
            <div className="team-badge" style={{ background: TEAM_COLORS[(currentTeam-1) % TEAM_COLORS.length] }}>{currentTeam}</div>
          </div>
          <div style={{ height: 8 }} />
          <div className="muted">Lag {currentTeam} valde: {selectedByTeam[currentTeam] ?? '-'}</div>
        </div>
      </div>
      <div className="card">
        <div className="muted">Kategori: {categoryText}</div>
        <div style={{ height: 22 }} />
        <div className="word">{hidden ? '••••••' : wordText}</div>
        <div style={{ height: 12 }} />
        <div className="muted">{remaining} ord kvar</div>
        <div className="buttons">
          <button className="btn" onClick={newWord}>Nytt ord</button>
          <button className="btn secondary" onClick={() => setHidden((s) => !s)}>{hidden ? 'Visa ord' : 'Dölj ord'}</button>
          <button className="btn secondary" onClick={resetDeck}>Återställ lek</button>
        </div>
      </div>

      <div className="card">
        <div className="muted">Välj kategori (markeras som använd när du klickar "Nytt ord")</div>
        <div style={{ height: 12 }} />
        <div className="buttons">
          {Object.keys(WORDS_BY_CATEGORY).map((c) => {
            const isSelected = (selectedByTeam[currentTeam] ?? null) === c
            const isUsed = (usedByTeam[currentTeam] ?? []).includes(c)
            const classes = ['btn', 'secondary']
            if (isSelected) classes.push('selected')
            if (isUsed) classes.push('used')
            return (
              <button
                key={c}
                className={classes.join(' ')}
                onClick={() => selectCategory(c)}
                disabled={isUsed}
              >
                {c}
              </button>
            )
          })}
        </div>
        <div style={{ height: 8 }} />
        <div className="muted">Använda kategorier: {(usedByTeam[currentTeam] ?? []).length}/{Object.keys(WORDS_BY_CATEGORY).length}</div>
      </div>

      

      <div style={{ textAlign: 'center' }}>
        <small className="muted">Totalt ord i listan: {TOTAL_WORDS}</small>
      </div>
    </div>
  )
}
