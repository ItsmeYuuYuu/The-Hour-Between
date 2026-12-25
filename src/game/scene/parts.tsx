import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

/** Khối vô hình giúp tia tương tác dễ trúng những vật nhỏ. */
export function HitBox({ size, position }: { size: [number, number, number]; position?: [number, number, number] }) {
  return <mesh position={position}><boxGeometry args={size} /><meshBasicMaterial transparent opacity={0} depthWrite={false} /></mesh>
}

/** Bóng người thoáng hiện rồi tan. Chỉ diễn khi `active` chuyển từ false sang true sau khi scene đã dựng. */
export function Apparition({ active, position, delay = 0.8, hold = 1.05 }: { active: boolean; position: [number, number, number]; delay?: number; hold?: number }) {
  const group = useRef<THREE.Group>(null)
  const material = useMemo(() => new THREE.MeshStandardMaterial({ color: '#0d0e0e', transparent: true, opacity: 0, roughness: 1 }), [])
  const started = useRef<number | null>(null)
  const previous = useRef(active)
  useEffect(() => {
    if (active && !previous.current) started.current = performance.now()
    previous.current = active
  }, [active])
  useEffect(() => () => material.dispose(), [material])
  useFrame(() => {
    if (started.current === null || !group.current) return
    const t = (performance.now() - started.current) / 1000 - delay
    const alpha = t < 0 ? 0 : t < 0.45 ? t / 0.45 : t < 0.45 + hold ? 1 : t < 1.35 + hold ? 1 - (t - 0.45 - hold) / 0.9 : 0
    group.current.visible = alpha > 0.01
    material.opacity = alpha * 0.9
    if (t > 1.4 + hold) started.current = null
  })
  return <group ref={group} position={position} visible={false}>
    <mesh position={[0, 0.48, 0]} scale={[1.15, 1, 0.7]} material={material}><capsuleGeometry args={[0.11, 0.62, 5, 10]} /></mesh>
    <mesh position={[0, 1.2, 0]} scale={[1.35, 1, 0.68]} material={material}><capsuleGeometry args={[0.15, 0.42, 5, 10]} /></mesh>
    <mesh position={[0, 1.7, 0]} scale={[0.95, 1.1, 0.95]} material={material}><sphereGeometry args={[0.115, 14, 10]} /></mesh>
  </group>
}

/** Vẽ texture gạch ô bằng canvas để một mặt sàn chỉ tốn một draw call. */
export function makeTileTexture(a: string, b: string, grout: string, repeatX: number, repeatZ: number) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const g = canvas.getContext('2d')!
  g.fillStyle = grout; g.fillRect(0, 0, 128, 128)
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    g.fillStyle = (i + j) % 2 ? a : b
    g.fillRect(i * 64 + 2, j * 64 + 2, 60, 60)
    g.fillStyle = 'rgba(0,0,0,0.13)'; g.fillRect(i * 64 + 26, j * 64 + 26, 12, 12)
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(repeatX, repeatZ)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}
