import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { TimeLayer } from '../data/timeLayers'
import { timeLayers } from '../data/timeLayers'
import { interactName } from '../data/interactions'
import type { GameState } from '../state/gameState'
import { Apparition, HitBox } from './parts'
import { Kitchen } from './Kitchen'

// Đồng hồ dừng ở 12:28. Ở năm 1994 nó còn chạy; trong sự kiện kết chương nó tự chạy lại từ đúng giờ đã dừng.
const STOPPED_SECONDS = 28 * 60
const PAST_START_SECONDS = 11 * 3600 + 52 * 60

function Clock({ running, past }: { running: boolean; past: boolean }) {
  const hour = useRef<THREE.Group>(null)
  const minute = useRef<THREE.Group>(null)
  const second = useRef<THREE.Group>(null)
  const startedAt = useRef(0)
  useEffect(() => { startedAt.current = performance.now() }, [running, past])
  useFrame(() => {
    const base = past ? PAST_START_SECONDS : STOPPED_SECONDS
    const s = running ? base + (performance.now() - startedAt.current) / 1000 : STOPPED_SECONDS
    if (hour.current) hour.current.rotation.z = -(s / 43200) * Math.PI * 2
    if (minute.current) minute.current.rotation.z = -(s / 3600) * Math.PI * 2
    if (second.current) { second.current.visible = running; second.current.rotation.z = -(Math.floor(s) / 60) * Math.PI * 2 }
  })
  return <group name={interactName('clock')} position={[0.48, 2.22, -3.89]}>
    <mesh castShadow rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.48, 0.48, 0.12, 48]} /><meshStandardMaterial color="#392b22" roughness={0.75} /></mesh>
    <mesh position={[0, 0, 0.067]}><circleGeometry args={[0.405, 48]} /><meshStandardMaterial color="#d0c5ac" roughness={0.86} /></mesh>
    <mesh position={[0, 0, 0.074]}><ringGeometry args={[0.39, 0.405, 48]} /><meshStandardMaterial color="#887250" metalness={0.35} roughness={0.5} /></mesh>
    {Array.from({ length: 12 }, (_, i) => {
      const angle = (i / 12) * Math.PI * 2
      return <mesh key={i} position={[Math.sin(angle) * 0.335, Math.cos(angle) * 0.335, 0.079]} rotation={[0, 0, -angle]}><boxGeometry args={[0.018, 0.046, 0.008]} /><meshStandardMaterial color="#47382d" /></mesh>
    })}
    <group ref={hour} position={[0, 0, 0.09]}><mesh position={[0, 0.085, 0]}><boxGeometry args={[0.018, 0.215, 0.008]} /><meshStandardMaterial color="#3a2e27" /></mesh></group>
    <group ref={minute} position={[0, 0, 0.094]}><mesh position={[0, 0.12, 0]}><boxGeometry args={[0.014, 0.29, 0.008]} /><meshStandardMaterial color="#584536" /></mesh></group>
    <group ref={second} position={[0, 0, 0.098]} visible={false}><mesh position={[0, 0.13, 0]}><boxGeometry args={[0.006, 0.33, 0.004]} /><meshStandardMaterial color="#712e24" /></mesh></group>
    <mesh position={[0, 0, 0.1]}><circleGeometry args={[0.035, 16]} /><meshStandardMaterial color="#712e24" /></mesh>
    <mesh position={[0, -0.57, 0.02]}><boxGeometry args={[0.12, 0.18, 0.08]} /><meshStandardMaterial color="#725c45" /></mesh>
  </group>
}

// Ảnh gia đình đổi theo năm: 1994 có bốn người, 2026 chỉ còn ba và một khoảng trống ở giữa.
const PHOTO_FIGURES = [
  { x: -0.23, y: 0.07, scale: 1, body: '#554b40', head: '#876d52', pastOnly: false },
  { x: -0.07, y: -0.015, scale: 0.66, body: '#6d5a3f', head: '#8a7257', pastOnly: true },
  { x: 0.09, y: 0.06, scale: 0.95, body: '#435349', head: '#76604a', pastOnly: false },
  { x: 0.25, y: 0.0, scale: 0.74, body: '#5d4c48', head: '#876d52', pastOnly: false },
]

function FamilyFrame({ year, keyTaken }: { year: TimeLayer; keyTaken: boolean }) {
  return <group name={interactName('photo')} position={[-1.55, 2.18, -3.88]} rotation={[0, 0, year === 2026 && keyTaken ? -0.07 : 0]}>
    <mesh castShadow><boxGeometry args={[0.85, 0.65, 0.075]} /><meshStandardMaterial color={year === 1994 ? '#694b32' : '#403a34'} roughness={0.72} /></mesh>
    <mesh position={[0, 0, 0.042]}><planeGeometry args={[0.71, 0.51]} /><meshStandardMaterial color={year === 1994 ? '#b6a176' : '#77766f'} roughness={0.95} /></mesh>
    <mesh position={[0, -0.1, 0.05]}><planeGeometry args={[0.62, 0.17]} /><meshStandardMaterial color={year === 1994 ? '#53604b' : '#555650'} roughness={1} /></mesh>
    {PHOTO_FIGURES.filter((f) => year === 1994 || !f.pastOnly).map((f) => <group key={f.x} position={[f.x, f.y, 0.056]} scale={f.scale}>
      <mesh><circleGeometry args={[0.055, 18]} /><meshStandardMaterial color={year === 1994 ? f.head : '#7c7368'} /></mesh>
      <mesh position={[0, -0.105, 0]}><circleGeometry args={[0.095, 18, 0, Math.PI]} /><meshStandardMaterial color={year === 1994 ? f.body : '#57534d'} /></mesh>
    </group>)}
  </group>
}

function TeaTable({ year }: { year: TimeLayer }) {
  const wood = year === 1994 ? '#654a34' : '#554c43'
  return <group position={[0, 0, 0.05]}>
    <mesh position={[0, 0.69, 0]} castShadow receiveShadow><boxGeometry args={[1.9, 0.12, 1.15]} /><meshStandardMaterial color={wood} roughness={0.62} /></mesh>
    {[[-0.79, -0.43], [0.79, -0.43], [-0.79, 0.43], [0.79, 0.43]].map(([x, z]) => <mesh key={`${x}-${z}`} position={[x, 0.34, z]} castShadow><boxGeometry args={[0.09, 0.64, 0.09]} /><meshStandardMaterial color={wood} roughness={0.7} /></mesh>)}
    <mesh position={[0, 0.762, 0]}><cylinderGeometry args={[0.21, 0.2, 0.035, 24]} /><meshStandardMaterial color={year === 1994 ? '#b0a38a' : '#8d8b82'} roughness={0.42} /></mesh>
    <mesh position={[0.43, 0.79, 0.16]}><cylinderGeometry args={[0.055, 0.065, 0.07, 20]} /><meshStandardMaterial color="#b7a98e" roughness={0.4} /></mesh>
    <mesh position={[0.43, 0.84, 0.16]}><torusGeometry args={[0.032, 0.009, 8, 16]} /><meshStandardMaterial color="#d0c3a4" /></mesh>
  </group>
}

const TILE_COLS = 12
const TILE_ROWS = 16

/** Sàn gạch bông phòng khách: 4 InstancedMesh thay cho 384 mesh rời. */
function TileFloor({ color }: { color: string }) {
  const tilesA = useRef<THREE.InstancedMesh>(null)
  const tilesB = useRef<THREE.InstancedMesh>(null)
  const dotsA = useRef<THREE.InstancedMesh>(null)
  const dotsB = useRef<THREE.InstancedMesh>(null)
  const half = (TILE_COLS * TILE_ROWS) / 2
  useLayoutEffect(() => {
    const m = new THREE.Matrix4()
    let a = 0, b = 0
    for (let x = 0; x < TILE_COLS; x++) for (let z = 0; z < TILE_ROWS; z++) {
      const muted = (x + z) % 2 === 0
      const px = (x - 5.5) * 0.5, pz = (z - 7.5) * 0.5
      const tiles = muted ? tilesA.current : tilesB.current
      const dots = muted ? dotsA.current : dotsB.current
      const index = muted ? a++ : b++
      tiles?.setMatrixAt(index, m.makeTranslation(px, 0, pz))
      dots?.setMatrixAt(index, m.makeTranslation(px, 0.02, pz))
    }
    for (const mesh of [tilesA.current, tilesB.current, dotsA.current, dotsB.current]) if (mesh) { mesh.instanceMatrix.needsUpdate = true; mesh.computeBoundingSphere() }
  }, [])
  return <group position={[0, 0.018, 0]}>
    <instancedMesh ref={tilesA} args={[undefined, undefined, half]} receiveShadow><boxGeometry args={[0.48, 0.035, 0.48]} /><meshStandardMaterial color={color} roughness={0.82} /></instancedMesh>
    <instancedMesh ref={tilesB} args={[undefined, undefined, half]} receiveShadow><boxGeometry args={[0.48, 0.035, 0.48]} /><meshStandardMaterial color="#aaa69a" roughness={0.82} /></instancedMesh>
    <instancedMesh ref={dotsA} args={[undefined, undefined, half]}><boxGeometry args={[0.105, 0.004, 0.105]} /><meshStandardMaterial color="#6e7066" roughness={0.95} /></instancedMesh>
    <instancedMesh ref={dotsB} args={[undefined, undefined, half]}><boxGeometry args={[0.105, 0.004, 0.105]} /><meshStandardMaterial color="#857d70" roughness={0.95} /></instancedMesh>
  </group>
}

function ShutterWindow({ year }: { year: TimeLayer }) {
  const lightColor = year === 1994 ? '#d5ad69' : '#9eb4c4'
  return <group position={[-3.0, 2.04, 1.56]}>
    <mesh castShadow><boxGeometry args={[0.09, 1.58, 1.48]} /><meshStandardMaterial color="#3d3831" roughness={0.82} /></mesh>
    <mesh position={[0.051, 0, 0]}><boxGeometry args={[0.018, 1.34, 1.23]} /><meshStandardMaterial color={lightColor} emissive={lightColor} emissiveIntensity={year === 1994 ? 0.32 : 0.45} roughness={0.6} /></mesh>
    {Array.from({ length: 8 }, (_, i) => <mesh key={i} position={[0.07, 0.55 - i * 0.155, 0]} castShadow><boxGeometry args={[0.07, 0.055, 1.3]} /><meshStandardMaterial color={year === 1994 ? '#5c4c38' : '#494a45'} roughness={0.88} /></mesh>)}
    {[-0.58, 0.58].map((z) => <mesh key={z} position={[0.07, 0, z]} castShadow><boxGeometry args={[0.07, 1.46, 0.065]} /><meshStandardMaterial color="#4d4539" roughness={0.8} /></mesh>)}
  </group>
}

function RoomProps({ state, clockRunning }: { state: GameState; clockRunning: boolean }) {
  const year = state.year
  return <>
    <TeaTable year={year} />
    <FamilyFrame year={year} keyTaken={state.hasKey} />
    <Clock running={clockRunning} past={year === 1994} />
    <group position={[-2.52, 0, 0.02]}>
      <mesh position={[0, 0.46, 0]} castShadow><boxGeometry args={[0.76, 0.11, 0.78]} /><meshStandardMaterial color={year === 1994 ? '#60452f' : '#51473e'} /></mesh>
      {[[-0.29, -0.29], [0.29, -0.29], [-0.29, 0.29], [0.29, 0.29]].map(([x,z]) => <mesh key={`${x}-${z}`} position={[x, 0.23, z]}><boxGeometry args={[0.07, 0.46, 0.07]} /><meshStandardMaterial color="#544334" /></mesh>)}
      <mesh position={[0, 0.72, -0.32]}><boxGeometry args={[0.7, 0.48, 0.07]} /><meshStandardMaterial color="#51463a" /></mesh>
    </group>
    <group position={[2.56, 0, -2.45]}>
      <mesh position={[0, 0.45, 0]} castShadow><boxGeometry args={[0.82, 0.9, 0.68]} /><meshStandardMaterial color="#494238" roughness={0.85} /></mesh>
      <mesh position={[0, 0.73, 0.355]}><boxGeometry args={[0.68, 0.24, 0.012]} /><meshStandardMaterial color="#55534b" /></mesh>
      {year === 1994 ? <group name={interactName('tv')} position={[0, 1.22, 0.05]}>
        <mesh castShadow><boxGeometry args={[0.63, 0.48, 0.38]} /><meshStandardMaterial color="#3c3732" roughness={0.7} /></mesh>
        <mesh position={[0, 0, 0.195]}><planeGeometry args={[0.5, 0.34]} /><meshStandardMaterial color="#283a38" emissive="#243b3a" emissiveIntensity={0.52} roughness={0.32} /></mesh>
        <mesh position={[0, -0.29, 0.12]}><boxGeometry args={[0.32, 0.055, 0.035]} /><meshStandardMaterial color="#5a5042" /></mesh>
      </group> : <>
        <group name={interactName('boxes')} position={[0, 0.99, -0.08]}>
          {[0, 1, 2].map((i) => <mesh key={i} position={[(i - 1) * 0.22, 0, 0]} rotation={[0, 0, (i - 1) * 0.035]} castShadow><boxGeometry args={[0.2, 0.17, 0.15]} /><meshStandardMaterial color={i === 1 ? '#857c68' : '#706b61'} roughness={1} /></mesh>)}
        </group>
        {!state.hasFlashlight && <group name={interactName('flashlight')} position={[-0.08, 0.935, 0.2]} rotation={[0, 0.35, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.024, 0.024, 0.15, 12]} /><meshStandardMaterial color="#8b2f27" roughness={0.5} /></mesh>
          <mesh position={[0.09, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.036, 0.026, 0.045, 12]} /><meshStandardMaterial color="#9c9a92" metalness={0.5} roughness={0.4} /></mesh>
          <HitBox size={[0.3, 0.14, 0.16]} />
        </group>}
      </>}
    </group>
    <group position={[2.8, 0, 1.5]}>
      <mesh position={[0, 0.91, 0]}><cylinderGeometry args={[0.23, 0.3, 0.34, 20]} /><meshStandardMaterial color="#413c34" /></mesh>
      <mesh position={[0, 0.35, 0]}><cylinderGeometry args={[0.04, 0.04, 0.7, 12]} /><meshStandardMaterial color="#5b5142" /></mesh>
      <mesh position={[0, 0.035, 0]}><cylinderGeometry args={[0.24, 0.24, 0.07, 20]} /><meshStandardMaterial color="#574a3b" /></mesh>
      <mesh position={[0, 1.18, 0]}><cylinderGeometry args={[0.18, 0.18, 0.025, 20]} /><meshStandardMaterial color="#9d8d6f" emissive="#322718" emissiveIntensity={0.3} /></mesh>
    </group>
    <mesh position={[0, 3.18, 0]}><cylinderGeometry args={[0.03, 0.03, 0.35, 12]} /><meshStandardMaterial color="#403d37" /></mesh>
    <group position={[0, 2.97, 0]}>
      <mesh><sphereGeometry args={[0.18, 20, 12]} /><meshStandardMaterial color="#d2b982" emissive="#6a4f27" emissiveIntensity={0.8} roughness={0.35} /></mesh>
      <pointLight color={year === 1994 ? '#e2b76e' : '#c6d0d3'} intensity={year === 1994 ? 32 : 19} distance={7} decay={2} />
    </group>
  </>
}

function HallFusebox({ year, solved, selection }: { year: TimeLayer; solved: boolean; selection: number }) {
  return <group name={interactName('fusebox')} position={[0.91, 1.48, 4.58]}>
    <mesh castShadow><boxGeometry args={[0.16, 0.72, 0.98]} /><meshStandardMaterial color="#4a443a" roughness={0.88} /></mesh>
    <mesh position={[-0.09, 0, 0]}><boxGeometry args={[0.025, 0.6, 0.85]} /><meshStandardMaterial color={year === 1994 ? '#95866c' : '#66645c'} roughness={0.84} /></mesh>
    {[-1, 0, 1].map((slot) => {
      const on = year === 1994 ? slot === 0 : solved && selection === slot + 1
      const selected = year === 2026 && !solved && selection === slot + 1
      return <group key={slot} position={[-0.11, 0.035, slot * 0.27]}>
        <mesh position={[-0.025, 0, 0]}><boxGeometry args={[0.035, 0.18, 0.16]} /><meshStandardMaterial color="#342f28" /></mesh>
        <mesh position={[-0.065, on ? 0.055 : -0.055, 0]} rotation={[0, 0, on ? 0.38 : -0.38]} castShadow><boxGeometry args={[0.055, 0.22, 0.1]} /><meshStandardMaterial color={on ? '#b9a77e' : selected ? '#8d7454' : '#6c6559'} roughness={0.62} /></mesh>
        <mesh position={[-0.04, 0.22, 0]}><boxGeometry args={[0.02, 0.025, 0.025]} /><meshStandardMaterial color={on ? '#d4bb7e' : '#454139'} emissive={on ? '#8b7444' : '#000000'} emissiveIntensity={on ? 0.45 : 0} /></mesh>
      </group>
    })}
    <mesh position={[-0.11, -0.51, 0]}><boxGeometry args={[0.02, 0.045, 0.28]} /><meshStandardMaterial color="#665d4e" /></mesh>
  </group>
}

function Hallway({ state }: { state: GameState }) {
  const { year, hallLit, finale } = state
  const light = useRef<THREE.PointLight>(null)
  const bulb = useRef<THREE.MeshStandardMaterial>(null)
  const flickerStart = useRef<number | null>(null)
  useEffect(() => { if (finale === 'hall') flickerStart.current = performance.now() }, [finale])
  useFrame(() => {
    if (!light.current) return
    const dead = year === 2026 && (finale === 'calling' || finale === 'done')
    let level = year === 1994 ? (hallLit ? 16 : 3) : hallLit && !dead ? 16 : 0
    if (year === 2026 && finale === 'hall' && flickerStart.current !== null) {
      const t = (performance.now() - flickerStart.current) / 1000
      level = !hallLit || t > 1.6 ? 0 : (Math.sin(t * 47) + Math.sin(t * 29) > 0.2 ? 16 : 1) * (1 - t / 1.9)
    }
    light.current.intensity = level
    if (bulb.current) bulb.current.emissiveIntensity = Math.min(1, level / 14)
  })
  const hallWall = year === 1994 ? '#756c59' : '#494b4a'
  return <group>
    <mesh position={[-1.04, 1.63, 6.28]} receiveShadow castShadow><boxGeometry args={[0.12, 3.26, 4.55]} /><meshStandardMaterial color={hallWall} roughness={0.98} /></mesh>
    <mesh position={[1.04, 1.63, 6.28]} receiveShadow castShadow><boxGeometry args={[0.12, 3.26, 4.55]} /><meshStandardMaterial color={hallWall} roughness={0.98} /></mesh>
    <mesh position={[0, 3.22, 6.28]} castShadow><boxGeometry args={[2.2, 0.12, 4.55]} /><meshStandardMaterial color={year === 1994 ? '#827963' : '#55544f'} roughness={0.96} /></mesh>
    <mesh position={[0, 0.02, 6.28]} receiveShadow><boxGeometry args={[2.08, 0.04, 4.55]} /><meshStandardMaterial color={year === 1994 ? '#897f68' : '#68675f'} roughness={0.9} /></mesh>
    <HallFusebox year={year} solved={hallLit} selection={state.panelChoice} />
    <mesh position={[0, 3.08, 6.2]}><cylinderGeometry args={[0.02, 0.02, 0.2, 8]} /><meshStandardMaterial color="#403d37" /></mesh>
    <mesh position={[0, 2.93, 6.2]}><sphereGeometry args={[0.075, 14, 10]} /><meshStandardMaterial ref={bulb} color="#cdbb92" emissive={year === 1994 ? '#d7b36f' : '#b9c6cc'} emissiveIntensity={0} roughness={0.4} /></mesh>
    <pointLight ref={light} position={[0, 2.8, 6.2]} color={year === 1994 ? '#d7b36f' : '#a9b7bd'} intensity={0} distance={6} />
    <Apparition active={hallLit} position={[0, 0.06, 7.95]} />
  </group>
}

export function HouseRoom({ state }: { state: GameState }) {
  const year = state.year
  const palette = timeLayers[year]
  const clockRunning = year === 1994 || state.finale === 'calling' || state.finale === 'done'
  const sideWall = year === 1994 ? '#796d59' : '#5d5e5a'
  const sun = useMemo(() => new THREE.Vector3(-3.8, 4.8, 3.4).normalize().multiplyScalar(30), [])
  return <group>
    <ambientLight color={palette.ambient} intensity={year === 1994 ? 0.48 : 0.34} />
    <hemisphereLight args={[palette.keyLight, '#302c27', 0.42]} />
    <directionalLight position={sun} color={palette.keyLight} intensity={year === 1994 ? 2.0 : 1.15} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0006} shadow-normalBias={0.03}
      shadow-camera-left={-15} shadow-camera-right={15} shadow-camera-top={15} shadow-camera-bottom={-15} shadow-camera-near={1} shadow-camera-far={70} />
    <pointLight position={[2.8, 2.4, -2.4]} color={palette.fillLight} intensity={year === 1994 ? 10 : 4} distance={6} />
    <pointLight position={[-2.75, 2.15, 1.55]} color={year === 1994 ? '#e6b96f' : '#a8bdcb'} intensity={year === 1994 ? 13 : 9} distance={5.2} />
    <TileFloor color={palette.tile} />
    <mesh position={[0, 3.34, 0]} receiveShadow><boxGeometry args={[6.4, 0.18, 8.25]} /><meshStandardMaterial color={year === 1994 ? '#a69a7f' : '#64625c'} roughness={0.96} /></mesh>
    <mesh position={[-3.18, 1.67, 0]} receiveShadow><boxGeometry args={[0.18, 3.34, 8.25]} /><meshStandardMaterial color={palette.wall} roughness={0.96} /></mesh>
    <mesh position={[3.18, 1.67, 0]} receiveShadow><boxGeometry args={[0.18, 3.34, 8.25]} /><meshStandardMaterial color={palette.wall} roughness={0.96} /></mesh>
    <mesh position={[0, 1.67, -4.08]} receiveShadow><boxGeometry args={[6.4, 3.34, 0.18]} /><meshStandardMaterial color={year === 1994 ? '#897e69' : '#686760'} roughness={0.95} /></mesh>
    <mesh position={[-2, 1.67, 4.08]} receiveShadow><boxGeometry args={[2.4, 3.34, 0.18]} /><meshStandardMaterial color={sideWall} roughness={0.96} /></mesh>
    <mesh position={[2, 1.67, 4.08]} receiveShadow><boxGeometry args={[2.4, 3.34, 0.18]} /><meshStandardMaterial color={sideWall} roughness={0.96} /></mesh>
    <mesh position={[0, 3.0, 4.08]} receiveShadow><boxGeometry args={[1.6, 0.68, 0.18]} /><meshStandardMaterial color={sideWall} roughness={0.96} /></mesh>
    <mesh position={[-0.77, 1.26, 4.02]} castShadow><boxGeometry args={[0.09, 2.52, 0.28]} /><meshStandardMaterial color="#3b3127" roughness={0.82} /></mesh>
    <mesh position={[0.77, 1.26, 4.02]} castShadow><boxGeometry args={[0.09, 2.52, 0.28]} /><meshStandardMaterial color="#3b3127" roughness={0.82} /></mesh>
    <mesh position={[0, 0.035, 4.08]}><boxGeometry args={[1.48, 0.06, 0.25]} /><meshStandardMaterial color="#4c4032" roughness={0.8} /></mesh>
    <mesh position={[-3.07, 0.42, -0.7]}><boxGeometry args={[0.018, 0.8, 3.3]} /><meshStandardMaterial color="#55564e" roughness={1} transparent opacity={0.22} /></mesh>
    <ShutterWindow year={year} />
    <RoomProps state={state} clockRunning={clockRunning} />
    <Hallway state={state} />
    <Kitchen state={state} />
    <Apparition active={state.finale === 'calling'} position={[0.48, 0.04, -3.45]} delay={1.6} hold={1.8} />
  </group>
}
