import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import type { GameState } from '../state/gameState'
import { audio, SOUND_POS } from './audio'
import { isPlaying, runtime } from './runtime'

/** Cập nhật tai nghe theo camera, giữ các lớp âm nền khớp với trạng thái, và rải âm thanh môi trường thưa. */
export function AudioDirector({ state }: { state: GameState }) {
  const { camera } = useThree()
  const forward = useRef(new THREE.Vector3())
  const nextAmbient = useRef(0)
  const { year, hallLit, radioOn, finale, muted } = state
  const hallPowered = year === 1994 ? hallLit : hallLit && (finale === 'none' || finale === 'armed')
  const clockRunning = year === 1994 || finale === 'calling' || finale === 'done'
  const sync = useRef(() => {})
  sync.current = () => audio.setScene({ year, hallLit: hallPowered, radioOn, clockRunning })
  useEffect(() => { sync.current() }, [year, hallPowered, radioOn, clockRunning])
  useEffect(() => { audio.setMuted(muted) }, [muted])
  useEffect(() => {
    // Trình duyệt chỉ cho phát âm thanh sau thao tác của người chơi.
    const unlock = () => { audio.start(); sync.current() }
    window.addEventListener('pointerdown', unlock); window.addEventListener('keydown', unlock)
    return () => { window.removeEventListener('pointerdown', unlock); window.removeEventListener('keydown', unlock) }
  }, [])
  useFrame(({ clock }) => {
    if (!audio.ready) return
    camera.getWorldDirection(forward.current)
    audio.setListener(camera.position.x, camera.position.y, camera.position.z, forward.current.x, forward.current.y, forward.current.z)
    if (!isPlaying() || year !== 2026 || finale === 'hall' || finale === 'calling') return
    const now = clock.elapsedTime
    if (nextAmbient.current === 0) nextAmbient.current = now + 9
    if (now < nextAmbient.current) return
    nextAmbient.current = now + 13 + Math.random() * 17
    const roll = Math.random()
    if (roll < 0.34) audio.drip(SOUND_POS.sink)
    else if (roll < 0.6) audio.creakFar(runtime.zone === 'living' ? SOUND_POS.door : SOUND_POS.upstairs)
    else if (roll < 0.82) audio.motorbike()
    else if (hallLit) audio.wings(SOUND_POS.roof)
    else audio.drip(SOUND_POS.sink)
  })
  return null
}

/** Sự kiện kết chương: đi từ bếp về phòng khách ở năm 2026 sau khi đã có sổ và cuộn băng. */
export function FinaleDirector({ state, onAdvance }: { state: GameState; onAdvance: (next: GameState['finale']) => void }) {
  const { camera } = useThree()
  const callingAt = useRef<number | null>(null)
  const { finale, year } = state
  useEffect(() => { callingAt.current = finale === 'calling' ? performance.now() : null }, [finale])
  useFrame(() => {
    if (year !== 2026 || runtime.frozen) return
    const z = camera.position.z
    if (finale === 'armed' && z < 7.9) onAdvance('hall')
    else if (finale === 'hall' && z < 3.3) onAdvance('calling')
    else if (finale === 'calling' && callingAt.current !== null && performance.now() - callingAt.current > 7000) { callingAt.current = null; onAdvance('done') }
  })
  return null
}
