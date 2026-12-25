import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { GameCanvas } from '../game/GameCanvas'
import { getPrompt, type InteractionTarget } from '../game/data/interactions'
import type { ClueId } from '../game/data/story'
import { clearSave, initialState, loadState, reducer, saveState, type GameState } from '../game/state/gameState'
import { audio, SOUND_POS } from '../game/systems/audio'
import { isPlaying, runtime, type Zone } from '../game/systems/runtime'
import { GameHud } from '../game/ui/GameHud'

function lockPointer() {
  const canvas = document.querySelector('canvas')
  if (!canvas) return
  // Chrome từ chối khóa chuột nếu gọi quá sớm sau khi nhấn Esc; khi đó người chơi chỉ cần nhấp lại.
  try { (canvas.requestPointerLock() as unknown as Promise<void> | undefined)?.catch?.(() => {}) } catch { /* bỏ qua */ }
}

export default function App() {
  const [saved] = useState(loadState)
  const [state, dispatch] = useReducer(reducer, saved ?? initialState)
  const [locked, setLocked] = useState(false)
  const [hasStarted, setHasStarted] = useState(runtime.debug)
  const [message, setMessage] = useState('')
  const [target, setTarget] = useState<InteractionTarget | null>(null)
  const [zone, setZone] = useState<Zone>('living')
  const [reading, setReading] = useState<ClueId | null>(null)
  const [journalOpen, setJournalOpen] = useState(false)
  const [showEnd, setShowEnd] = useState(false)
  const [initialShifts] = useState(state.shifts)

  const live = useRef({ state, reading, journalOpen, showEnd })
  live.current = { state, reading, journalOpen, showEnd }
  runtime.frozen = reading !== null || journalOpen || showEnd
  runtime.kitchenAccessible = state.year === 1994 || state.kitchenOpen

  const timers = useRef<number[]>([])
  const messageTimer = useRef(0)
  const later = useCallback((ms: number, run: () => void) => { timers.current.push(window.setTimeout(run, ms)) }, [])
  const flash = useCallback((text: string, ms = 3200) => {
    window.clearTimeout(messageTimer.current)
    setMessage(text)
    messageTimer.current = window.setTimeout(() => setMessage(''), ms)
  }, [])
  useEffect(() => () => { timers.current.forEach(window.clearTimeout); window.clearTimeout(messageTimer.current) }, [])
  useEffect(() => { saveState(state) }, [state])

  const handleLockChange = useCallback((value: boolean) => {
    setLocked(value)
    if (value) setHasStarted(true)
  }, [])

  // Nhìn vào cầu dao ở năm 1994 là đã thấy manh mối.
  useEffect(() => {
    if (target === 'fusebox' && state.year === 1994 && !state.sawFuseboxClue) {
      dispatch({ type: 'patch', patch: { sawFuseboxClue: true } })
      dispatch({ type: 'addClue', id: 'fusebox' })
    }
  }, [target, state.year, state.sawFuseboxClue])

  const read = useCallback((id: ClueId, patch?: Partial<GameState>) => {
    dispatch({ type: 'addClue', id })
    if (patch) dispatch({ type: 'patch', patch })
    setReading(id)
    audio.paper()
  }, [])

  const interact = useCallback((next: InteractionTarget | null) => {
    const { state: s, reading: open, journalOpen: journal, showEnd: ended } = live.current
    if (ended || journal) return
    if (open) { setReading(null); audio.paper(); return }
    if (!next || !getPrompt(next, s)) return
    const past = s.year === 1994
    switch (next) {
      case 'clock':
        if (s.finale === 'hall' || s.finale === 'calling') { flash('Kim đồng hồ không chịu nhúc nhích.'); return }
        dispatch({ type: 'toggleYear' })
        audio.shift()
        flash(past ? 'Không khí lạnh lẽo trở lại.' : 'Căn phòng cũ vẫn ở đây.', 2300)
        return
      case 'fusebox': {
        if (past) { flash('Cầu dao giữa đang bật.'); return }
        if (s.hallLit) { flash(s.finale === 'none' || s.finale === 'armed' ? 'Bóng đèn hành lang vẫn sáng.' : 'Cầu dao vẫn bật, nhưng bóng đèn đã cháy.'); return }
        if (!s.sawFuseboxClue) { flash('Ba cần gạt giống hệt nhau. Hãy xem cầu dao này ở năm 1994 trước.'); return }
        const choice = (s.panelChoice + 1) % 3
        audio.click(SOUND_POS.fusebox)
        if (choice === 1) {
          dispatch({ type: 'patch', patch: { panelChoice: choice, hallLit: true } })
          flash('Một tiếng cạch khô khốc. Đèn hành lang bật sáng.')
          later(900, () => audio.sting())
        } else {
          dispatch({ type: 'patch', patch: { panelChoice: choice } })
          flash('Cầu dao bật lên. Bóng đèn vẫn tắt.')
        }
        return
      }
      case 'photo':
        if (!past && s.knowsKey && !s.hasKey) {
          dispatch({ type: 'patch', patch: { hasKey: true } })
          audio.key()
          flash('Sau khung ảnh có một chiếc chìa khóa đồng, dán bằng băng keo đã giòn.', 4200)
          return
        }
        read(past ? 'photo-1994' : 'photo-2026')
        return
      case 'boxes': read('boxes'); return
      case 'tv': flash('Màn hình chỉ có nhiễu. Không đài nào phát vào giờ này.'); return
      case 'flashlight':
        dispatch({ type: 'patch', patch: { hasFlashlight: true, flashlightOn: true } })
        audio.pickup()
        flash('Nhặt đèn pin. Nhấn F để bật hoặc tắt.')
        return
      case 'door':
        if (s.hasKey) {
          dispatch({ type: 'patch', patch: { kitchenOpen: true } })
          audio.key(); later(350, () => audio.creak(SOUND_POS.door))
          flash('Ổ khóa kêu một tiếng rồi bung ra.')
        } else {
          dispatch({ type: 'patch', patch: { doorTried: true } })
          audio.rattle(SOUND_POS.door)
          flash('Ổ khóa đã rỉ. Phải có chìa mới mở được.')
        }
        return
      case 'hanh-note': read('hanh-note', { knowsKey: true }); return
      case 'meal': read(past ? 'meal-1994' : 'meal-2026'); return
      case 'toy': read('toy'); return
      case 'ledger': read(past ? 'ledger-1994' : 'ledger-2026'); return
      case 'radio':
        dispatch({ type: 'patch', patch: { radioOn: !s.radioOn } })
        audio.click(SOUND_POS.radio)
        flash(s.radioOn ? 'Radio im bặt. Căn bếp chỉ còn tiếng quạt.' : 'Một điệu nhạc không lời, lẫn trong tiếng rè.')
        return
      case 'cassette': audio.pickup(); read('cassette', { hasCassette: true }); return
      case 'feather': read('feather'); later(500, () => audio.wings(SOUND_POS.roof)); return
    }
  }, [flash, later, read])

  const handleFinale = useCallback((next: GameState['finale']) => {
    const s = live.current.state
    dispatch({ type: 'patch', patch: { finale: next } })
    if (next === 'hall') {
      if (s.hallLit) audio.flicker(SOUND_POS.hallLight)
      later(1100, () => audio.knock(SOUND_POS.upstairs, 3))
      later(3000, () => audio.wings(SOUND_POS.roof))
      flash(s.hallLit ? 'Đèn hành lang chập chờn rồi tắt hẳn.' : 'Có tiếng gõ ba lần, từ trên lầu.', 4000)
    } else if (next === 'calling') {
      audio.sting()
      later(1700, () => audio.whisper(SOUND_POS.upstairs))
      later(1800, () => flash('“…Khang…”', 4200))
      dispatch({ type: 'addClue', id: 'calling' })
    } else if (next === 'done') {
      setShowEnd(true)
      if (document.pointerLockElement) document.exitPointerLock()
    }
  }, [flash, later])

  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.code === 'Tab') {
        event.preventDefault()
        const { reading: open, showEnd: ended } = live.current
        if (event.repeat || !isPlaying() || open || ended) return
        setJournalOpen((value) => !value); audio.paper()
        return
      }
      if (event.repeat || !isPlaying()) return
      const s = live.current.state
      if (event.code === 'KeyF' && s.hasFlashlight) { dispatch({ type: 'patch', patch: { flashlightOn: !s.flashlightOn } }); audio.click([runtime.player.x, runtime.player.y - 0.3, runtime.player.z]) }
      if (event.code === 'KeyM') dispatch({ type: 'patch', patch: { muted: !s.muted } })
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])

  const resume = useCallback(() => { audio.start(); lockPointer() }, [])
  const continueAfterEnd = useCallback(() => { setShowEnd(false); resume() }, [resume])
  const toggleMute = useCallback(() => dispatch({ type: 'patch', patch: { muted: !live.current.state.muted } }), [])
  const toggleQuality = useCallback(() => dispatch({ type: 'patch', patch: { quality: live.current.state.quality === 'high' ? 'low' : 'high' } }), [])
  const reset = useCallback(() => {
    timers.current.forEach(window.clearTimeout); timers.current = []
    clearSave()
    dispatch({ type: 'reset' })
    runtime.resetPlayer = true
    setReading(null); setJournalOpen(false); setShowEnd(false); setMessage('')
    resume()
  }, [resume])

  const prompt = useMemo(() => target ? getPrompt(target, state) : null, [target, state])
  const resumed = saved !== null && (saved.clues.length > 0 || saved.shifts > 0)

  useEffect(() => {
    if (!runtime.debug) return
    ;(window as unknown as { __gt: unknown }).__gt = { runtime, live, dispatch, interact: () => interact(runtime.focused as InteractionTarget | null) }
  }, [interact])

  return <main className="game-shell">
    <GameCanvas state={state} onTargetChange={setTarget} onLockChange={handleLockChange} onZoneChange={setZone} onInteract={interact} onFinale={handleFinale} />
    <GameHud state={state} prompt={prompt} locked={locked || runtime.debug} started={hasStarted} resumed={resumed} message={message} zone={zone} reading={reading} journalOpen={journalOpen} showEnd={showEnd}
      onResume={resume} onReset={reset} onToggleMute={toggleMute} onToggleQuality={toggleQuality} onContinue={continueAfterEnd} />
    {state.shifts !== initialShifts && <div key={state.shifts} className="transition-wash is-visible" />}
  </main>
}
