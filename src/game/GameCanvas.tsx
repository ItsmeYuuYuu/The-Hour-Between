import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import type { TimeLayer } from './data/timeLayers'
import { HouseRoom } from './scene/HouseRoom'
import { FirstPersonController } from './systems/FirstPersonController'
import { InteractionSystem } from './systems/InteractionSystem'
import type { InteractionTarget } from './data/interactions'

type Props = { year: TimeLayer; puzzleSolved: boolean; panelSelection: number; onTargetChange: (target: InteractionTarget | null) => void; onLockChange: (locked: boolean) => void; onInteract: (target: InteractionTarget) => void }

export function GameCanvas(props: Props) {
  return <Canvas shadows dpr={[1, 1.5]} camera={{ position: [0, 1.65, 2.6], fov: 75, near: 0.1, far: 35 }} gl={{ antialias: true }}>
    <color attach="background" args={['#101312']} />
    <fog attach="fog" args={[props.year === 2026 ? '#252a2d' : '#51483b', 8, 19]} />
    <Suspense fallback={null}>
      <HouseRoom year={props.year} puzzleSolved={props.puzzleSolved} selection={props.panelSelection} />
      <FirstPersonController onLockChange={props.onLockChange} />
      <InteractionSystem onTargetChange={props.onTargetChange} onInteract={props.onInteract} />
    </Suspense>
  </Canvas>
}
