import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import type { InteractionTarget } from '../data/interactions'

export function InteractionSystem({ onTargetChange, onInteract }: { onTargetChange: (target: InteractionTarget | null) => void; onInteract: (target: InteractionTarget) => void }) {
  const { camera, scene } = useThree()
  const raycaster = useRef(new THREE.Raycaster())
  const target = useRef<InteractionTarget | null>(null)
  useFrame(() => {
    raycaster.current.setFromCamera(new THREE.Vector2(0, 0), camera)
    const clock = scene.getObjectByName('wall-clock-interactable')
    const fusebox = scene.getObjectByName('hall-fusebox-interactable')
    const clockHit = clock ? raycaster.current.intersectObject(clock, true).find((item) => item.distance < 2.65) : undefined
    const fuseboxHit = fusebox ? raycaster.current.intersectObject(fusebox, true).find((item) => item.distance < 2.35) : undefined
    const next: InteractionTarget | null = clockHit && (!fuseboxHit || clockHit.distance < fuseboxHit.distance) ? 'clock' : fuseboxHit ? 'fusebox' : null
    if (next !== target.current) onTargetChange(next)
    target.current = next
  })
  useEffect(() => {
    const key = (event: KeyboardEvent) => { if (event.code === 'KeyE' && target.current && document.pointerLockElement) { event.preventDefault(); onInteract(target.current) } }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [onInteract])
  return null
}
