import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import type { TimeLayer } from '../data/timeLayers'

/** Ánh phản chiếu môi trường dựng sẵn trong three (không tải HDR ngoài), cường độ thấp để không phá ánh sáng cảnh. */
export function ReflectionEnvironment({ year }: { year: TimeLayer }) {
  const { gl, scene } = useThree()
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const room = new RoomEnvironment()
    const target = pmrem.fromScene(room, 0.04)
    scene.environment = target.texture
    return () => { scene.environment = null; target.dispose(); pmrem.dispose(); room.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); (m.material as THREE.Material | undefined)?.dispose?.() }) }
  }, [gl, scene])
  useEffect(() => { scene.environmentIntensity = year === 1994 ? 0.2 : 0.13 }, [scene, year])
  return null
}

const DUST_ZONES: { min: [number, number, number]; size: [number, number, number]; count: number }[] = [
  { min: [-2.9, 0.3, -3.8], size: [5.8, 2.7, 7.6], count: 230 },
  { min: [-0.8, 0.3, 4.3], size: [1.6, 2.6, 4.0], count: 50 },
  { min: [-2.3, 0.3, 8.8], size: [4.6, 2.5, 4.0], count: 150 },
]

/** Bụi lơ lửng bắt sáng. */
export function Dust({ year }: { year: TimeLayer }) {
  const points = useRef<THREE.Points>(null)
  const { geometry, seeds } = useMemo(() => {
    const total = DUST_ZONES.reduce((n, z) => n + z.count, 0)
    const positions = new Float32Array(total * 3), s = new Float32Array(total)
    let i = 0
    for (const zone of DUST_ZONES) for (let k = 0; k < zone.count; k++, i++) {
      positions[i * 3] = zone.min[0] + Math.random() * zone.size[0]
      positions[i * 3 + 1] = zone.min[1] + Math.random() * zone.size[1]
      positions[i * 3 + 2] = zone.min[2] + Math.random() * zone.size[2]
      s[i] = Math.random() * 100
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return { geometry: g, seeds: s }
  }, [])
  const sprite = useMemo(() => {
    const canvas = document.createElement('canvas'); canvas.width = canvas.height = 32
    const g = canvas.getContext('2d')!
    const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16)
    grad.addColorStop(0, 'rgba(255,255,255,1)'); grad.addColorStop(0.4, 'rgba(255,255,255,0.5)'); grad.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = grad; g.fillRect(0, 0, 32, 32)
    return new THREE.CanvasTexture(canvas)
  }, [])
  useEffect(() => () => { geometry.dispose(); sprite.dispose() }, [geometry, sprite])
  useFrame(({ clock }, delta) => {
    const attr = geometry.getAttribute('position') as THREE.BufferAttribute
    const arr = attr.array as Float32Array, t = clock.elapsedTime, d = Math.min(delta, 0.05)
    for (let i = 0; i < seeds.length; i++) {
      const s = seeds[i]
      arr[i * 3] += Math.sin(t * 0.21 + s) * 0.018 * d
      arr[i * 3 + 2] += Math.cos(t * 0.17 + s * 1.3) * 0.018 * d
      let y = arr[i * 3 + 1] - (0.006 + (s % 7) * 0.0012) * d
      if (y < 0.25) y = 2.9
      arr[i * 3 + 1] = y
    }
    attr.needsUpdate = true
  })
  return <points ref={points} geometry={geometry} frustumCulled={false} raycast={() => null}>
    <pointsMaterial map={sprite} size={0.022} sizeAttenuation transparent opacity={year === 1994 ? 0.32 : 0.2} color={year === 1994 ? '#ffe2ae' : '#cfdde6'} depthWrite={false} blending={THREE.AdditiveBlending} />
  </points>
}
