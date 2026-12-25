import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { timeLayers } from './data/timeLayers'
import type { InteractionTarget } from './data/interactions'
import { Dust, ReflectionEnvironment } from './scene/Atmosphere'
import { Effects } from './scene/Effects'
import { HouseRoom } from './scene/HouseRoom'
import type { GameState } from './state/gameState'
import { AudioDirector, FinaleDirector } from './systems/Directors'
import { FirstPersonController } from './systems/FirstPersonController'
import { Flashlight } from './systems/Flashlight'
import { InteractionSystem } from './systems/InteractionSystem'
import type { Zone } from './systems/runtime'

type Props = {
  state: GameState
  onTargetChange: (target: InteractionTarget | null) => void
  onLockChange: (locked: boolean) => void
  onZoneChange: (zone: Zone) => void
  onInteract: (target: InteractionTarget | null) => void
  onFinale: (next: GameState['finale']) => void
}

export function GameCanvas({ state, onTargetChange, onLockChange, onZoneChange, onInteract, onFinale }: Props) {
  return <Canvas shadows dpr={[1, 1.5]} camera={{ position: [0, 1.65, 2.6], fov: 75, near: 0.1, far: 35 }} gl={{ antialias: true, powerPreference: 'high-performance' }}>
    <color attach="background" args={['#101312']} />
    <fog attach="fog" args={[timeLayers[state.year].fog, 8, 19]} />
    <Suspense fallback={null}>
      <HouseRoom state={state} />
      <ReflectionEnvironment year={state.year} />
      {state.quality === 'high' && <Dust year={state.year} />}
      {state.quality === 'high' && <Effects />}
      <FirstPersonController onLockChange={onLockChange} onZoneChange={onZoneChange} />
      <InteractionSystem onTargetChange={onTargetChange} onInteract={onInteract} />
      <Flashlight on={state.hasFlashlight && state.flashlightOn} />
      <AudioDirector state={state} />
      <FinaleDirector state={state} onAdvance={onFinale} />
    </Suspense>
  </Canvas>
}
