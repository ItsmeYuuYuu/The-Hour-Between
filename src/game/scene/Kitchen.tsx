import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { interactName } from '../data/interactions'
import type { GameState } from '../state/gameState'
import { HALL_END_Z } from '../systems/collision'
import { HitBox, makeTileTexture } from './parts'
import { Surf, type SurfaceKind } from './materials'

// Khu bếp / khu sau (PLAN.md mục 6.2). Mesh procedural, cùng ngôn ngữ hình khối với phòng khách.
const DOOR_OPEN_ANGLE = -2.95
const Z0 = HALL_END_Z
const ROOM_CENTER_Z = 10.79

type V3 = [number, number, number]

function Box({ p, s, c, rough = 0.9, cast = false, receive = false, rot, surf, rep }: { p: V3; s: V3; c: string; rough?: number; cast?: boolean; receive?: boolean; rot?: V3; surf?: SurfaceKind; rep?: [number, number] }) {
  return <mesh position={p} rotation={rot} castShadow={cast} receiveShadow={receive}><boxGeometry args={s} />{surf ? <Surf kind={surf} color={c} repeat={rep} rough={rough} bump={surf.startsWith('wood') ? 0.28 : 0.5} /> : <meshStandardMaterial color={c} roughness={rough} />}</mesh>
}

function KitchenDoor({ open, locked, past }: { open: boolean; locked: boolean; past: boolean }) {
  const hinge = useRef<THREE.Group>(null)
  const first = useRef(true)
  useEffect(() => {
    // Lần dựng đầu (kể cả khi nạp bản lưu) đặt cửa đúng vị trí ngay, không diễn hoạt cảnh.
    if (first.current && hinge.current) { hinge.current.rotation.y = open ? DOOR_OPEN_ANGLE : 0; first.current = false }
  }, [open])
  useFrame((_, delta) => {
    if (!hinge.current) return
    const target = open ? DOOR_OPEN_ANGLE : 0
    const diff = target - hinge.current.rotation.y
    if (Math.abs(diff) > 0.001) hinge.current.rotation.y += diff * Math.min(1, delta * 2.4)
  })
  const wood = past ? '#6b4f36' : '#4a4138'
  return <group ref={hinge} position={[-0.55, 0, Z0]}>
    <group name={interactName('door')} position={[0.55, 1.125, 0]}>
      <Box p={[0, 0, 0]} s={[1.1, 2.25, 0.05]} c={wood} rough={0.7} cast surf={past ? 'wood' : 'woodOld'} rep={[0.5, 1]} rot={[0, 0, 0]} />
      <Box p={[0, 0.5, -0.03]} s={[0.78, 0.8, 0.012]} c={past ? '#5d442f' : '#40392f'} />
      <Box p={[0, -0.55, -0.03]} s={[0.78, 0.8, 0.012]} c={past ? '#5d442f' : '#40392f'} />
      <Box p={[0.42, -0.05, -0.045]} s={[0.05, 0.16, 0.04]} c="#8a7a55" rough={0.5} />
      {locked && <group position={[0.42, -0.2, -0.06]}>
        <Box p={[0, 0, 0]} s={[0.075, 0.085, 0.03]} c="#7a4a2c" rough={0.7} />
        <mesh position={[0, 0.055, 0]}><torusGeometry args={[0.026, 0.007, 6, 12, Math.PI]} /><meshStandardMaterial color="#6b6557" metalness={0.5} roughness={0.5} /></mesh>
      </group>}
    </group>
  </group>
}

function DiningTable({ past }: { past: boolean }) {
  const wood = past ? '#6a4d35' : '#4f463d'
  return <group position={[-0.9, 0, 10.9]}>
    <Box p={[0, 0.74, 0]} s={[1.5, 0.06, 0.9]} c={wood} rough={past ? 0.45 : 0.7} cast receive surf={past ? 'wood' : 'woodOld'} />
    {[[-0.68, -0.38], [0.68, -0.38], [-0.68, 0.38], [0.68, 0.38]].map(([x, z]) => <Box key={`${x}${z}`} p={[x, 0.36, z]} s={[0.07, 0.72, 0.07]} c={wood} />)}
    {[[-0.42, -0.66], [0.42, -0.66], [-0.42, 0.66], [0.42, 0.66]].map(([x, z]) => <Box key={`s${x}${z}`} p={[x, 0.21, z]} s={[0.3, 0.42, 0.3]} c={past ? '#7a5c3e' : '#514940'} cast />)}
    <group name={interactName('meal')}>
      <HitBox size={[1.5, 0.3, 0.9]} position={[0, 0.9, 0]} />
      {past ? <>
        {[[-0.42, -0.27], [0.42, -0.27], [-0.42, 0.27], [0.42, 0.27]].map(([x, z]) => <group key={`b${x}${z}`} position={[x, 0.795, z]}>
          <mesh><cylinderGeometry args={[0.062, 0.04, 0.05, 16]} /><meshStandardMaterial color="#d9d2bd" roughness={0.4} /></mesh>
          <mesh position={[0, 0.022, 0]}><cylinderGeometry args={[0.054, 0.054, 0.012, 16]} /><meshStandardMaterial color="#efe9d8" roughness={0.9} /></mesh>
          <Box p={[0.11, -0.018, 0]} s={[0.008, 0.008, 0.2]} c="#3b2c20" />
          <Box p={[0.125, -0.018, 0]} s={[0.008, 0.008, 0.2]} c="#3b2c20" />
        </group>)}
        <mesh position={[0, 0.79, 0]}><cylinderGeometry args={[0.17, 0.12, 0.04, 20]} /><meshStandardMaterial color="#c9c2a8" roughness={0.45} /></mesh>
        <mesh position={[0, 0.815, 0]}><cylinderGeometry args={[0.13, 0.13, 0.02, 20]} /><meshStandardMaterial color="#5e6b3f" roughness={0.9} /></mesh>
        <mesh position={[0.02, 0.83, -0.27]}><cylinderGeometry args={[0.1, 0.09, 0.12, 18]} /><meshStandardMaterial color="#77736a" metalness={0.4} roughness={0.5} /></mesh>
      </> : <>
        <mesh position={[0.42, 0.795, 0.27]} rotation={[Math.PI, 0, 0]}><cylinderGeometry args={[0.062, 0.04, 0.05, 16]} /><meshStandardMaterial color="#8d8a80" roughness={0.7} /></mesh>
        <Box p={[0, 0.772, 0]} s={[1.46, 0.004, 0.86]} c="#6b665c" rough={1} />
      </>}
    </group>
  </group>
}

function Cupboard({ past }: { past: boolean }) {
  const wood = past ? '#70553a' : '#4c443a'
  return <group position={[-2.2, 0, 9.5]}>
    <Box p={[0, 0.85, 0]} s={[0.6, 1.5, 1.0]} c={wood} rough={0.75} cast surf={past ? 'wood' : 'woodOld'} />
    {[[-0.25, -0.44], [0.25, -0.44], [-0.25, 0.44], [0.25, 0.44]].map(([x, z]) => <Box key={`${x}${z}`} p={[x, 0.05, z]} s={[0.06, 0.1, 0.06]} c={wood} />)}
    <Box p={[0.303, 1.15, 0]} s={[0.01, 0.7, 0.84]} c={past ? '#8f8a6d' : '#5b5a51'} rough={1} />
    <Box p={[0.303, 0.45, 0]} s={[0.01, 0.5, 0.84]} c={past ? '#614930' : '#423b32'} />
    {past && <group name={interactName('hanh-note')} position={[0.312, 1.22, 0.12]} rotation={[0, Math.PI / 2, 0.06]}>
      <mesh><planeGeometry args={[0.17, 0.22]} /><meshStandardMaterial color="#e3dcc2" roughness={1} side={THREE.DoubleSide} /></mesh>
      {[0.06, 0.03, 0, -0.03, -0.06].map((y, i) => <mesh key={y} position={[i === 4 ? -0.025 : 0, y, 0.002]}><planeGeometry args={[i === 4 ? 0.08 : 0.13, 0.006]} /><meshStandardMaterial color="#3f4a5e" /></mesh>)}
      <mesh position={[0, 0.095, 0.004]}><circleGeometry args={[0.009, 10]} /><meshStandardMaterial color="#8b2f27" /></mesh>
      <HitBox size={[0.3, 0.34, 0.08]} />
    </group>}
  </group>
}

function Workbench({ past }: { past: boolean }) {
  const wood = past ? '#644831' : '#463e35'
  return <group position={[2.12, 0, 11.1]}>
    <Box p={[0, 0.78, 0]} s={[0.7, 0.06, 1.8]} c={wood} rough={0.6} cast receive surf={past ? 'wood' : 'woodOld'} />
    {[[-0.3, -0.84], [0.3, -0.84], [-0.3, 0.84], [0.3, 0.84]].map(([x, z]) => <Box key={`${x}${z}`} p={[x, 0.375, z]} s={[0.07, 0.75, 0.07]} c={wood} />)}
    <Box p={[0.33, 1.45, 0]} s={[0.03, 0.9, 1.6]} c={past ? '#59432e' : '#3d362e'} />
    {[-0.55, -0.1, 0.4].map((z, i) => <group key={z} position={[0.3, 1.5 + (i % 2) * 0.12, z]} rotation={[0, 0, Math.PI / 2]}>
      <mesh><cylinderGeometry args={[0.13 - i * 0.015, 0.13 - i * 0.015, 0.04, 24]} /><meshStandardMaterial color="#3a2c22" roughness={0.7} /></mesh>
      <mesh position={[0, 0.022, 0]}><cylinderGeometry args={[0.105 - i * 0.015, 0.105 - i * 0.015, 0.006, 24]} /><meshStandardMaterial color={past ? '#d3c9ae' : '#8f8b7f'} roughness={0.85} /></mesh>
    </group>)}
    {[[-0.12, -0.6, 0.05], [0.08, -0.38, 0.04], [-0.2, -0.25, 0.035]].map(([x, z, r]) => <mesh key={`${x}${z}`} position={[x, 0.81 + r, z]}><cylinderGeometry args={[r, r, r * 2, 16]} /><meshStandardMaterial color="#8a7a55" metalness={0.5} roughness={0.45} /></mesh>)}
    <Box p={[0.1, 0.815, 0.05]} s={[0.012, 0.012, 0.16]} c="#77736a" rot={[0, 0.5, 0]} />
    <Box p={[0.16, 0.815, 0.12]} s={[0.012, 0.012, 0.13]} c="#77736a" rot={[0, -0.3, 0]} />
    <group name={interactName('ledger')} position={[-0.1, 0.826, 0.5]} rotation={[0, 0.18, 0]}>
      <Box p={[0, 0, 0]} s={[0.34, 0.03, 0.26]} c={past ? '#3f2f25' : '#2f2823'} rough={0.8} cast />
      <Box p={[-0.085, 0.017, 0]} s={[0.155, 0.006, 0.23]} c={past ? '#e6dfc6' : '#a39d8c'} rough={1} />
      <Box p={[0.085, 0.017, 0]} s={[0.155, 0.006, 0.23]} c={past ? '#e2dac0' : '#9b9585'} rough={1} />
      <HitBox size={[0.42, 0.2, 0.34]} position={[0, 0.08, 0]} />
    </group>
    <group position={[0.18, 0.81, 0.78]}>
      <mesh position={[0, 0.02, 0]}><cylinderGeometry args={[0.07, 0.08, 0.04, 14]} /><meshStandardMaterial color="#3b3833" /></mesh>
      <Box p={[0, 0.2, 0]} s={[0.02, 0.36, 0.02]} c="#3b3833" />
      <mesh position={[-0.07, 0.38, -0.02]} rotation={[0, 0, -0.9]}><coneGeometry args={[0.09, 0.14, 14, 1, true]} /><meshStandardMaterial color="#4c5a48" side={THREE.DoubleSide} emissive="#d9ae62" emissiveIntensity={past ? 0.35 : 0} /></mesh>
      <pointLight position={[-0.12, 0.3, -0.05]} color="#e9bd72" intensity={past ? 5 : 0} distance={3} />
    </group>
  </group>
}

function Counter({ state }: { state: GameState }) {
  const past = state.year === 1994
  return <group position={[-1.0, 0, 12.7]}>
    <Box p={[0, 0.41, 0]} s={[3.0, 0.82, 0.6]} c={past ? '#8d866f' : '#5b5b55'} rough={0.95} cast />
    <Box p={[0, 0.84, 0]} s={[3.04, 0.04, 0.64]} c={past ? '#b3ad98' : '#74746c'} rough={0.5} receive />
    <Box p={[-1.1, 0.855, 0]} s={[0.5, 0.012, 0.4]} c="#3c3f3e" rough={0.4} />
    <Box p={[-1.1, 1.05, 0.26]} s={[0.03, 0.34, 0.03]} c="#8b8879" rough={0.4} />
    <Box p={[-1.1, 1.2, 0.18]} s={[0.03, 0.03, 0.18]} c="#8b8879" rough={0.4} />
    {past ? <>
      <mesh position={[0.9, 0.95, 0]}><cylinderGeometry args={[0.13, 0.15, 0.18, 16]} /><meshStandardMaterial color="#4c5a52" roughness={0.6} /></mesh>
      <mesh position={[0.9, 1.1, 0]}><cylinderGeometry args={[0.15, 0.13, 0.12, 18]} /><meshStandardMaterial color="#2c2b29" roughness={0.6} /></mesh>
      <group name={interactName('radio')} position={[-0.2, 0.97, 0.05]}>
        <Box p={[0, 0, 0]} s={[0.36, 0.2, 0.1]} c="#5b4631" rough={0.6} cast />
        <mesh position={[-0.08, 0, -0.052]} rotation={[0, Math.PI, 0]}><circleGeometry args={[0.07, 18]} /><meshStandardMaterial color="#2b2622" /></mesh>
        <Box p={[0.1, 0.03, -0.052]} s={[0.12, 0.05, 0.004]} c="#d8c690" />
        <mesh position={[0.1, 0.031, -0.056]}><boxGeometry args={[0.1, 0.012, 0.002]} /><meshStandardMaterial color="#e8b860" emissive="#e8a040" emissiveIntensity={state.radioOn ? 1.2 : 0} /></mesh>
        <Box p={[0.15, 0.25, 0.03]} s={[0.006, 0.3, 0.006]} c="#9b988c" rot={[0, 0, -0.25]} />
        <HitBox size={[0.44, 0.3, 0.2]} />
      </group>
    </> : <>
      <Box p={[0.75, 0.97, 0.02]} s={[0.42, 0.22, 0.34]} c="#857c68" rough={1} cast />
      <Box p={[0.75, 1.085, -0.17]} s={[0.42, 0.012, 0.14]} c="#7a715e" rough={1} rot={[0.9, 0, 0]} />
      {!state.hasCassette && <group name={interactName('cassette')} position={[0.3, 0.872, -0.1]} rotation={[0, 0.4, 0]}>
        <Box p={[0, 0, 0]} s={[0.13, 0.02, 0.085]} c="#cfcabb" rough={0.4} />
        <Box p={[0, 0.011, 0]} s={[0.1, 0.002, 0.05]} c="#e6dfc6" />
        <Box p={[0, 0.0125, 0]} s={[0.05, 0.002, 0.018]} c="#33302c" />
        <HitBox size={[0.26, 0.18, 0.22]} position={[0, 0.06, 0]} />
      </group>}
    </>}
  </group>
}

export function Kitchen({ state }: { state: GameState }) {
  const past = state.year === 1994
  const open = past || state.kitchenOpen
  const wall = past ? '#a3977a' : '#6c6e6a'
  const plaster: SurfaceKind = past ? 'plaster' : 'plasterOld'
  const dado = past ? '#6f8272' : '#49524e'
  const floor = useMemo(() => ({
    past: makeTileTexture('#9aa58c', '#c9c0a2', '#77715f', 5, 4.5),
    present: makeTileTexture('#6c736d', '#8b8980', '#4b4c48', 5, 4.5),
  }), [])
  useEffect(() => () => { floor.past.dispose(); floor.present.dispose() }, [floor])
  const glow = past ? '#d9b26c' : '#8fa5b5'
  return <group>
    <mesh position={[0, 0.02, ROOM_CENTER_Z]} receiveShadow><boxGeometry args={[5.12, 0.04, 4.6]} /><meshStandardMaterial map={past ? floor.past : floor.present} roughness={past ? 0.5 : 0.68} /></mesh>
    <Box p={[0, 3.16, ROOM_CENTER_Z]} s={[5.3, 0.12, 4.7]} c={past ? '#b0a488' : '#6d6c66'} cast surf={plaster} rep={[2.6, 2.3]} />
    <Box p={[-2.56, 1.55, ROOM_CENTER_Z]} s={[0.12, 3.1, 4.7]} c={wall} cast receive surf={plaster} rep={[2.4, 1.6]} />
    <Box p={[2.56, 1.55, ROOM_CENTER_Z]} s={[0.12, 3.1, 4.7]} c={wall} cast receive surf={plaster} rep={[2.4, 1.6]} />
    <Box p={[0, 1.55, 13.06]} s={[5.24, 3.1, 0.12]} c={wall} cast receive surf={plaster} rep={[2.6, 1.6]} />
    <Box p={[-1.58, 1.55, Z0]} s={[1.96, 3.1, 0.12]} c={wall} cast receive surf={plaster} rep={[1, 1.6]} />
    <Box p={[1.58, 1.55, Z0]} s={[1.96, 3.1, 0.12]} c={wall} cast receive surf={plaster} rep={[1, 1.6]} />
    <Box p={[0, 2.73, Z0]} s={[1.2, 0.86, 0.12]} c={wall} cast />
    <Box p={[-0.6, 1.15, Z0]} s={[0.09, 2.3, 0.18]} c="#3b3127" rough={0.82} />
    <Box p={[0.6, 1.15, Z0]} s={[0.09, 2.3, 0.18]} c="#3b3127" rough={0.82} />
    <Box p={[0, 2.32, Z0]} s={[1.29, 0.09, 0.18]} c="#3b3127" rough={0.82} />
    <Box p={[-2.495, 0.55, ROOM_CENTER_Z]} s={[0.012, 1.1, 4.5]} c={dado} />
    <Box p={[2.495, 0.55, ROOM_CENTER_Z]} s={[0.012, 1.1, 4.5]} c={dado} />
    <Box p={[0, 0.55, 12.995]} s={[5.0, 1.1, 0.012]} c={dado} />
    <KitchenDoor open={open} locked={!past && !state.kitchenOpen} past={past} />
    <DiningTable past={past} />
    <Cupboard past={past} />
    <Workbench past={past} />
    <Counter state={state} />
    <group position={[1.4, 1.9, 12.98]}>
      <Box p={[0, 0, 0]} s={[1.3, 1.2, 0.09]} c="#3d3831" rough={0.82} />
      <mesh position={[0, 0, -0.05]}><boxGeometry args={[1.08, 0.98, 0.018]} /><meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={past ? 0.4 : 0.28} roughness={0.6} /></mesh>
      {Array.from({ length: 6 }, (_, i) => <Box key={i} p={[0, 0.4 - i * 0.16, -0.07]} s={[1.14, 0.05, 0.06]} c={past ? '#5c4c38' : '#494a45'} />)}
      <Box p={[0, -0.05, -0.085]} s={[0.05, 0.9, 0.03]} c="#4d4539" />
    </group>
    {!past && <group name={interactName('feather')} position={[1.45, 0.046, 12.42]} rotation={[0, 0.6, 0]}>
      <Box p={[0, 0, 0]} s={[0.05, 0.005, 0.26]} c="#0b0b0c" rough={0.6} />
      <Box p={[0, 0.003, -0.02]} s={[0.012, 0.004, 0.3]} c="#1b1b1c" />
      <HitBox size={[0.4, 0.22, 0.44]} position={[0, 0.1, 0]} />
    </group>}
    {past && <group name={interactName('toy')} position={[0.35, 0.04, 10.0]} rotation={[0, 0.7, 0]}>
      <Box p={[0, 0.06, 0]} s={[0.22, 0.06, 0.1]} c="#9b3228" rough={0.5} cast />
      <Box p={[-0.03, 0.115, 0]} s={[0.1, 0.05, 0.09]} c="#b24a35" rough={0.5} />
      {[[-0.07, -0.055], [0.07, -0.055], [-0.07, 0.055], [0.07, 0.055]].map(([x, z]) => <mesh key={`${x}${z}`} position={[x, 0.03, z]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.03, 0.03, 0.018, 12]} /><meshStandardMaterial color="#26231f" /></mesh>)}
      <HitBox size={[0.34, 0.26, 0.24]} position={[0, 0.1, 0]} />
    </group>}
    <mesh position={[0, 2.98, ROOM_CENTER_Z]}><cylinderGeometry args={[0.02, 0.02, 0.24, 8]} /><meshStandardMaterial color="#403d37" /></mesh>
    <mesh position={[0, 2.82, ROOM_CENTER_Z]}><sphereGeometry args={[0.08, 14, 10]} /><meshStandardMaterial color="#d2b982" emissive="#d9a95a" emissiveIntensity={past ? 0.9 : 0} roughness={0.4} /></mesh>
    <pointLight position={[0, 2.7, ROOM_CENTER_Z]} color="#e6b96f" intensity={past ? 24 : 0} distance={8} castShadow={past && state.quality === 'high'} shadow-mapSize={[512, 512]} shadow-bias={-0.003} shadow-normalBias={0.04} />
    <pointLight position={[1.4, 1.9, 12.4]} color={past ? '#e0b871' : '#9db4c6'} intensity={past ? 6 : 5} distance={5.5} />
  </group>
}
