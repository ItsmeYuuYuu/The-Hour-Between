import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

/** Đèn pin gắn theo camera. Luôn nằm trong scene (cường độ 0 khi tắt) để không phải biên dịch lại shader. */
export function Flashlight({ on }: { on: boolean }) {
  const { camera, scene } = useThree()
  const light = useMemo(() => {
    const spot = new THREE.SpotLight('#f3e3bd', 0, 12, 0.5, 0.85, 1.5)
    spot.position.set(0.22, -0.2, 0.1)
    spot.target.position.set(0, -0.05, -4)
    return spot
  }, [])
  useEffect(() => {
    scene.add(camera); camera.add(light); camera.add(light.target)
    return () => { camera.remove(light); camera.remove(light.target); scene.remove(camera); light.dispose() }
  }, [camera, scene, light])
  useFrame((_, delta) => { light.intensity += ((on ? 24 : 0) - light.intensity) * Math.min(1, delta * 14) })
  return null
}
