import type { TimeLayer } from '../data/timeLayers'
import type { ClueId } from '../data/story'

export type GameState = {
  year: TimeLayer
  shifts: number
  panelChoice: number
  sawFuseboxClue: boolean
  hallLit: boolean
  knowsKey: boolean
  hasKey: boolean
  doorTried: boolean
  kitchenOpen: boolean
  hasFlashlight: boolean
  flashlightOn: boolean
  radioOn: boolean
  hasCassette: boolean
  finale: 'none' | 'armed' | 'hall' | 'calling' | 'done'
  clues: ClueId[]
  muted: boolean
  quality: 'high' | 'low'
}

export const initialState: GameState = {
  year: 2026, shifts: 0, panelChoice: 0, sawFuseboxClue: false, hallLit: false,
  knowsKey: false, hasKey: false, doorTried: false, kitchenOpen: false,
  hasFlashlight: false, flashlightOn: false, radioOn: true, hasCassette: false,
  finale: 'none', clues: [], muted: false, quality: 'high',
}

export type Action =
  | { type: 'patch'; patch: Partial<GameState> }
  | { type: 'toggleYear' }
  | { type: 'addClue'; id: ClueId }
  | { type: 'reset' }

function withFinale(state: GameState): GameState {
  if (state.finale === 'none' && state.hasCassette && state.clues.includes('ledger-2026')) return { ...state, finale: 'armed' }
  return state
}

export function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'patch': return withFinale({ ...state, ...action.patch })
    case 'toggleYear': return { ...state, year: state.year === 2026 ? 1994 : 2026, shifts: state.shifts + 1 }
    case 'addClue': return state.clues.includes(action.id) ? state : withFinale({ ...state, clues: [...state.clues, action.id] })
    case 'reset': return { ...initialState, muted: state.muted, quality: state.quality }
  }
}

const SAVE_KEY = 'gio-trung-save-v1'

export function loadState(): GameState | null {
  try {
    const raw = window.localStorage.getItem(SAVE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<GameState>
    if (parsed.year !== 1994 && parsed.year !== 2026) return null
    const merged = { ...initialState, ...parsed, clues: Array.isArray(parsed.clues) ? parsed.clues : [] }
    // Sự kiện kết chương đang diễn ra dở thì cho diễn lại từ đầu.
    if (merged.finale === 'hall' || merged.finale === 'calling') merged.finale = 'armed'
    return merged
  } catch { return null }
}

export function saveState(state: GameState) {
  try { window.localStorage.setItem(SAVE_KEY, JSON.stringify(state)) } catch { /* không lưu được thì chơi tiếp trong bộ nhớ */ }
}

export function clearSave() {
  try { window.localStorage.removeItem(SAVE_KEY) } catch { /* bỏ qua */ }
}
