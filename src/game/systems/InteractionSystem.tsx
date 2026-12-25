import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { DEFAULT_RANGE, INTERACT_PREFIX, interactionRange, type InteractionTarget } from '../data/interactions'
import { isPlaying, runtime } from './runtime'

const CENTER = new THREE.Vector2(0, 0)
const MAX_RANGE = 2.7

function resolve(object: THREE.Object3D | null): { target: InteractionTarget | null; visible: boolean } {
  let target: InteractionTarget | null = null
  for (let node = object; node; node = node.parent) {
    if (!node.visible) return { target: null, visible: false }
    if (!target && node.name.startsWith(INTERACT_PREFIX)) target = node.name.slice(INTERACT_PREFIX.length) as InteractionTarget
  }
  return { target, visible: true }
}

/** Raycast từ tâm màn hình. Vật gần nhất đang hiển thị quyết định mục tiêu, nên tường và đồ đạc che được vật tương tác. */
export function InteractionSystem({ onTargetChange, onInteract }: { onTargetChange: (target: InteractionTarget | null) => void; onInteract: (target: InteractionTarget | null) => void }) {
  const { camera, scene } = useThree()
  const raycaster = useRef(new THREE.Raycaster())
  const hits = useRef<THREE.Intersection[]>([])
  const target = useRef<InteractionTarget | null>(null)
  const frame = useRef(0)
  useFrame(() => {
    if (frame.current++ % 2) return
    let next: InteractionTarget | null = null
    if (!runtime.frozen) {
      raycaster.current.setFromCamera(CENTER, camera)
      raycaster.current.far = MAX_RANGE
      hits.current.length = 0
      raycaster.current.intersectObjects(scene.children, true, hits.current)
      for (const hit of hits.current) {
        // Chỉ mesh mới che được tia; hạt bụi và các đối tượng phụ trợ thì bỏ qua.
        if (!(hit.object as THREE.Mesh).isMesh) continue
        const found = resolve(hit.object)
        if (!found.visible) continue
        if (found.target && hit.distance <= (interactionRange[found.target] ?? DEFAULT_RANGE)) next = found.target
        break
      }
    }
    if (next !== target.current) { target.current = next; runtime.focused = next; onTargetChange(next) }
  })
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.code !== 'KeyE' || event.repeat || !isPlaying()) return
      event.preventDefault(); onInteract(target.current)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [onInteract])
  return null
}
