import { useCallback, useEffect, useState } from 'react'
import { GameCanvas } from '../game/GameCanvas'
import type { TimeLayer } from '../game/data/timeLayers'
import { GameHud } from '../game/ui/GameHud'
import type { InteractionTarget } from '../game/data/interactions'

export default function App() {
  const [year, setYear] = useState<TimeLayer>(2026)
  const [locked, setLocked] = useState(false)
  const [message, setMessage] = useState('')
  const [target, setTarget] = useState<InteractionTarget | null>(null)
  const [panelChoice, setPanelChoice] = useState(0)
  const [puzzleSolved, setPuzzleSolved] = useState(false)
  const [sawFuseboxClue, setSawFuseboxClue] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const handleLockChange = useCallback((value: boolean) => {
    setLocked(value)
    if (value) setHasStarted(true)
  }, [])
  const handleTargetChange = useCallback((next: InteractionTarget | null) => {
    setTarget(next)
    if (next === 'fusebox' && year === 1994) setSawFuseboxClue(true)
  }, [year])
  useEffect(() => {
    if (target === 'fusebox' && year === 1994) setSawFuseboxClue(true)
  }, [target, year])

  const flashMessage = (text: string) => {
    setMessage(text)
    window.setTimeout(() => setMessage(''), 2300)
  }

  const interact = (nextTarget: InteractionTarget) => {
    if (nextTarget === 'clock') {
      setYear((current) => current === 2026 ? 1994 : 2026)
      flashMessage(year === 2026 ? 'Căn phòng cũ vẫn ở đây.' : 'Không khí lạnh lẽo trở lại.')
      return
    }
    if (year === 1994) { flashMessage('Cầu dao giữa đang bật.'); return }
    if (puzzleSolved) { flashMessage('Bóng đèn hành lang vẫn sáng.'); return }
    if (!sawFuseboxClue) { flashMessage('Hãy kiểm tra cầu dao ở năm 1994 trước.'); return }
    const choice = (panelChoice + 1) % 3
    setPanelChoice(choice)
    if (choice === 1) {
      setPuzzleSolved(true)
      flashMessage('Một tiếng cạch khô khốc. Đèn hành lang bật sáng.')
    } else flashMessage('Cầu dao bật lên. Bóng đèn vẫn tắt.')
  }

  const resume = () => { document.querySelector('canvas')?.requestPointerLock() }

  return <main className="game-shell">
    <GameCanvas year={year} puzzleSolved={puzzleSolved} panelSelection={panelChoice} onTargetChange={handleTargetChange} onLockChange={handleLockChange} onInteract={interact} />
    <GameHud year={year} focusedTarget={target} locked={locked} started={hasStarted} puzzleSolved={puzzleSolved} sawFuseboxClue={sawFuseboxClue} message={message} onResume={resume} />
    <div className={`transition-wash ${message ? 'is-visible' : ''}`} />
  </main>
}
