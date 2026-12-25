import { PointerLockControls } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const ROOM_LIMIT = 2.82
const BLOCKERS = [
  { minX: -0.95, maxX: 0.95, minZ: -0.55, maxZ: 0.65 }, // low tea table
  { minX: -2.88, maxX: -2.15, minZ: -0.42, maxZ: 0.54 }, // chair
]

export function FirstPersonController({ onLockChange }: { onLockChange: (locked: boolean) => void }) {
  const { camera } = useThree()
  const keys = useRef(new Set<string>())
  const direction = useRef(new THREE.Vector3())
  const forward = useRef(new THREE.Vector3())
  const right = useRef(new THREE.Vector3())

  useEffect(() => {
    camera.rotation.set(0, 0, 0)
    const down = (event: KeyboardEvent) => { if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ShiftLeft', 'ShiftRight'].includes(event.code)) { event.preventDefault(); keys.current.add(event.code) } }
    const up = (event: KeyboardEvent) => keys.current.delete(event.code)
    window.addEventListener('keydown', down); window.addEventListener('keyup', up)
    const onChange = () => onLockChange(document.pointerLockElement !== null)
    document.addEventListener('pointerlockchange', onChange)
    return () => {
      window.removeEventListener('keydown', down); window.removeEventListener('keyup', up)
      document.removeEventListener('pointerlockchange', onChange)
    }
  }, [camera, onLockChange])

  useFrame((_, delta) => {
    if (!document.pointerLockElement) return
    const input = keys.current
    direction.current.set(Number(input.has('KeyD')) - Number(input.has('KeyA')), 0, Number(input.has('KeyS')) - Number(input.has('KeyW')))
    if (direction.current.lengthSq() === 0) return
    direction.current.normalize()
    camera.getWorldDirection(forward.current); forward.current.y = 0; forward.current.normalize()
    right.current.crossVectors(forward.current, new THREE.Vector3(0, 1, 0)).normalize()
    const speed = input.has('ShiftLeft') || input.has('ShiftRight') ? 3.65 : 2.35
    const moveX = (right.current.x * direction.current.x + forward.current.x * -direction.current.z) * speed * Math.min(delta, 0.04)
    const moveZ = (right.current.z * direction.current.x + forward.current.z * -direction.current.z) * speed * Math.min(delta, 0.04)
    const candidateZ = camera.position.z + moveZ
    const inHall = camera.position.z > 2.88 || candidateZ > 2.88
    const hallLimit = 0.47
    const nextX = THREE.MathUtils.clamp(camera.position.x + moveX, inHall ? -hallLimit : -ROOM_LIMIT, inHall ? hallLimit : ROOM_LIMIT)
    const nextZ = THREE.MathUtils.clamp(candidateZ, -ROOM_LIMIT, inHall ? 8.18 : ROOM_LIMIT)
    const blocked = BLOCKERS.some((box) => nextX > box.minX - 0.28 && nextX < box.maxX + 0.28 && nextZ > box.minZ - 0.28 && nextZ < box.maxZ + 0.28)
    if (!blocked) camera.position.set(nextX, 1.65, nextZ)
    else {
      if (!BLOCKERS.some((box) => nextX > box.minX - 0.28 && nextX < box.maxX + 0.28 && camera.position.z > box.minZ - 0.28 && camera.position.z < box.maxZ + 0.28)) camera.position.x = nextX
      if (!BLOCKERS.some((box) => camera.position.x > box.minX - 0.28 && camera.position.x < box.maxX + 0.28 && nextZ > box.minZ - 0.28 && nextZ < box.maxZ + 0.28)) camera.position.z = nextZ
    }
  })
  return <PointerLockControls selector="canvas" pointerSpeed={0.72} />
}
