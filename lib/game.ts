import { WORDS_BY_CATEGORY } from './words'

const USED_KEY = 'pictionary_used_categories_v1'

export type UsedByTeam = Record<number, string[]>

export function saveUsedByTeam(u: UsedByTeam) {
  try {
    localStorage.setItem(USED_KEY, JSON.stringify(u))
  } catch {}
}

export function loadUsedByTeam(): UsedByTeam {
  try {
    const raw = localStorage.getItem(USED_KEY)
    if (!raw) return {}
    return JSON.parse(raw)
  } catch {
    return {}
  }
}

export function resetTeamUsed(u: UsedByTeam, team: number): UsedByTeam {
  const next = { ...u }
  next[team] = []
  return next
}

export function categoriesList(): string[] {
  return Object.keys(WORDS_BY_CATEGORY)
}
