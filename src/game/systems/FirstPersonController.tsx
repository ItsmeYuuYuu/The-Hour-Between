import { PointerLockControls } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { audio } from './audio'
import { canStand, PLAYER_START, zoneAt } from './collision'
import { isPlaying, runtime, type Zone } from './runtime'

const EYE = 1.65
const MOVE_KEYS = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ShiftLeft', 'ShiftRight']
const UP = new THREE.Vector3(0, 1, 0)

export function FirstPersonController({ onLockChange, onZoneChange }: { onLockChange: (locked: boolean) => void; onZoneChange: (zone: Zone) => void }) {
  const { camera } = useThree()
  const keys = useRef(new Set<string>())
  const direction = useRef(new THREE.Vector3())
  const forward = useRef(new THREE.Vector3())
  const right = useRef(new THREE.Vector3())
  const travelled = useRef(0)
  const nextStep = useRef(0.5)

  useEffect(() => {
    camera.rotation.set(0, 0, 0)
    if (runtime.debug) (window as unknown as { __cam: THREE.Camera }).__cam = camera
    const held = keys.current
    const down = (event: KeyboardEvent) => { if (MOVE_KEYS.includes(event.code)) { event.preventDefault(); held.add(event.code) } }
    const up = (event: KeyboardEvent) => held.delete(event.code)
    const clear = () => held.clear()
    const onChange = () => { clear(); onLockChange(document.pointerLockElement !== null) }
    window.addEventListener('keydown', down); window.addEventListener('keyup', up); window.addEventListener('blur', clear)
    document.addEventListener('pointerlockchange', onChange)
    return () => {
      window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); window.removeEventListener('blur', clear)
      document.removeEventListener('pointerlockchange', onChange)
    }
  }, [camera, onLockChange])

  useFrame((_, delta) => {
    if (runtime.resetPlayer) {
      runtime.resetPlayer = false
      camera.position.set(PLAYER_START.x, EYE, PLAYER_START.z); camera.rotation.set(0, 0, 0)
      travelled.current = 0; nextStep.current = 0.5
    }
    const pos = camera.position
    const zone = zoneAt(pos.z)
    if (zone !== runtime.zone) { runtime.zone = zone; onZoneChange(zone) }
    runtime.player.copy(pos)
    if (!isPlaying() || runtime.frozen) return
    const input = keys.current
    direction.current.set(Number(input.has('KeyD')) - Number(input.has('KeyA')), 0, Number(input.has('KeyS')) - Number(input.has('KeyW')))
    if (direction.current.lengthSq() === 0) { pos.y += (EYE - pos.y) * Math.min(1, delta * 8); return }
    direction.current.normalize()
    camera.getWorldDirection(forward.current); forward.current.y = 0
    if (forward.current.lengthSq() < 1e-6) return
    forward.current.normalize()
    right.current.crossVectors(forward.current, UP).normalize()
    const fast = input.has('ShiftLeft') || input.has('ShiftRight')
    const step = (fast ? 3.65 : 2.35) * Math.min(delta, 0.04)
    const moveX = (right.current.x * direction.current.x + forward.current.x * -direction.current.z) * step
    const moveZ = (right.current.z * direction.current.x + forward.current.z * -direction.current.z) * step
    const open = runtime.kitchenAccessible
    let nx = pos.x, nz = pos.z
    if (canStand(pos.x + moveX, pos.z + moveZ, open)) { nx += moveX; nz += moveZ }
    else if (canStand(pos.x + moveX, pos.z, open)) nx += moveX
    else if (canStand(pos.x, pos.z + moveZ, open)) nz += moveZ
    const moved = Math.hypot(nx - pos.x, nz - pos.z)
    if (moved === 0) return
    travelled.current += moved
    pos.set(nx, EYE + Math.sin(travelled.current * 5.2) * 0.022, nz)
    if (travelled.current >= nextStep.current) { nextStep.current = travelled.current + (fast ? 0.95 : 0.72); audio.footstep(zone, fast) }
  })
  return <PointerLockControls selector="canvas" pointerSpeed={0.72} />
}
