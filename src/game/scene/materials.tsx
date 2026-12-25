import { useMemo } from 'react'
import * as THREE from 'three'

// Texture vật liệu vẽ bằng canvas (không dùng asset ngoài). Ảnh xám nhân với màu của material nên một texture dùng lại được cho mọi tông màu.
export type SurfaceKind = 'plaster' | 'plasterOld' | 'wood' | 'woodOld'

function mulberry(seed: number) {
  return () => { seed |= 0; seed = seed + 0x6d2b79f5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
}

function canvasOf(size: number) {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = size
  return { canvas, g: canvas.getContext('2d')! }
}

function speckle(g: CanvasRenderingContext2D, size: number, rand: () => number, count: number, alpha: number) {
  for (let i = 0; i < count; i++) {
    const v = rand() > 0.5 ? 255 : 0
    g.fillStyle = `rgba(${v},${v},${v},${rand() * alpha})`
    const s = 1 + rand() * 2.5
    g.fillRect(rand() * size, rand() * size, s, s)
  }
}

function blotches(g: CanvasRenderingContext2D, size: number, rand: () => number, count: number, alpha: number, dark = true) {
  for (let i = 0; i < count; i++) {
    const x = rand() * size, y = rand() * size, r = 30 + rand() * 110
    // Vẽ lặp qua mép để texture nối liền khi lát.
    for (const ox of [-size, 0, size]) for (const oy of [-size, 0, size]) {
      const grad = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r)
      const c = dark ? '0,0,0' : '255,255,255'
      grad.addColorStop(0, `rgba(${c},${alpha * (0.4 + rand() * 0.6)})`); grad.addColorStop(1, `rgba(${c},0)`)
      g.fillStyle = grad; g.fillRect(x + ox - r, y + oy - r, r * 2, r * 2)
    }
  }
}

function drawPlaster(old: boolean) {
  const size = 512, { canvas, g } = canvasOf(size), rand = mulberry(old ? 7 : 3)
  g.fillStyle = old ? '#dcdcdc' : '#ececec'; g.fillRect(0, 0, size, size)
  blotches(g, size, rand, 26, 0.07); blotches(g, size, rand, 14, 0.06, false)
  speckle(g, size, rand, 9000, 0.07)
  if (old) {
    // Vệt ẩm chảy dọc, mảng mốc và vài vết nứt chân chim.
    for (let i = 0; i < 22; i++) {
      // Mỗi vệt là một elip kéo dài, mờ dần ra mép để không lộ cạnh.
      const x = rand() * size, w = 5 + rand() * 16, h = 90 + rand() * 260, top = rand() * 200
      g.save(); g.translate(x, top + h / 2); g.scale(w / h, 1)
      const grad = g.createRadialGradient(0, -h * 0.25, 0, 0, 0, h / 2)
      grad.addColorStop(0, `rgba(28,32,28,${0.1 + rand() * 0.12})`); grad.addColorStop(1, 'rgba(28,32,28,0)')
      g.fillStyle = grad; g.fillRect(-h / 2, -h / 2, h, h); g.restore()
    }
    blotches(g, size, rand, 12, 0.12)
    g.strokeStyle = 'rgba(20,20,20,0.35)'; g.lineWidth = 1
    for (let i = 0; i < 6; i++) {
      let x = rand() * size, y = rand() * size
      g.beginPath(); g.moveTo(x, y)
      for (let k = 0; k < 9; k++) { x += (rand() - 0.5) * 34; y += 8 + rand() * 22; g.lineTo(x, y) }
      g.stroke()
    }
  }
  return canvas
}

function drawWood(old: boolean) {
  const size = 512, { canvas, g } = canvasOf(size), rand = mulberry(old ? 21 : 11)
  g.fillStyle = old ? '#d2d2d2' : '#e4e4e4'; g.fillRect(0, 0, size, size)
  for (let i = 0; i < 150; i++) {
    const y = rand() * size, amp = 2 + rand() * 7, phase = rand() * 6.28, freq = 0.004 + rand() * 0.012
    g.strokeStyle = `rgba(${rand() > 0.3 ? '0,0,0' : '255,255,255'},${0.04 + rand() * (old ? 0.16 : 0.11)})`
    g.lineWidth = 0.6 + rand() * 2.2
    g.beginPath()
    for (let x = 0; x <= size; x += 8) { const yy = y + Math.sin(x * freq * 6.28 + phase) * amp; if (x === 0) g.moveTo(x, yy); else g.lineTo(x, yy) }
    g.stroke()
  }
  for (let i = 0; i < 3; i++) {
    const x = rand() * size, y = rand() * size
    for (let r = 14; r > 2; r -= 3) { g.strokeStyle = `rgba(0,0,0,${0.08 + rand() * 0.08})`; g.beginPath(); g.ellipse(x, y, r * 2.2, r, 0, 0, 6.29); g.stroke() }
  }
  speckle(g, size, rand, old ? 5000 : 2500, 0.06)
  if (old) blotches(g, size, rand, 8, 0.12)
  return canvas
}

const sources = new Map<SurfaceKind, HTMLCanvasElement>()
const variants = new Map<string, { map: THREE.CanvasTexture; bump: THREE.CanvasTexture }>()

function surfaceTextures(kind: SurfaceKind, rx: number, ry: number) {
  const key = `${kind}|${rx}|${ry}`
  let entry = variants.get(key)
  if (!entry) {
    let source = sources.get(kind)
    if (!source) { source = kind.startsWith('plaster') ? drawPlaster(kind === 'plasterOld') : drawWood(kind === 'woodOld'); sources.set(kind, source) }
    const make = (color: boolean) => {
      const t = new THREE.CanvasTexture(source)
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 4
      t.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace
      return t
    }
    entry = { map: make(true), bump: make(false) }
    variants.set(key, entry)
  }
  return entry
}

/** Material chuẩn có vân bề mặt. `repeat` tính theo số lần lát trên mặt lớn của khối. */
export function Surf({ kind, color, repeat = [1, 1], rough = 0.9, metal = 0, bump = 0.5 }: { kind: SurfaceKind; color: string; repeat?: [number, number]; rough?: number; metal?: number; bump?: number }) {
  const tex = useMemo(() => surfaceTextures(kind, repeat[0], repeat[1]), [kind, repeat[0], repeat[1]]) // eslint-disable-line react-hooks/exhaustive-deps
  return <meshStandardMaterial color={color} map={tex.map} bumpMap={tex.bump} bumpScale={bump} roughness={rough} metalness={metal} />
}

/** Gạch bông: mỗi lần lặp là một khối 2×2 viên, hoa văn nối nhau ở bốn góc. */
export function makeCementTile(a: string, b: string, accent: string, line: string, grout: string, worn: boolean, repeatX: number, repeatZ: number) {
  const size = 512, half = size / 2, rand = mulberry(worn ? 5 : 9)
  const color = canvasOf(size), height = canvasOf(size)
  const h = height.g
  h.fillStyle = '#b4b4b4'; h.fillRect(0, 0, size, size)
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    const g = color.g, x = i * half, y = j * half, base = (i + j) % 2 ? a : b
    g.save(); g.beginPath(); g.rect(x, y, half, half); g.clip()
    g.fillStyle = base; g.fillRect(x, y, half, half)
    g.fillStyle = accent
    for (const [cx, cy] of [[x, y], [x + half, y], [x, y + half], [x + half, y + half]]) { g.beginPath(); g.arc(cx, cy, half * 0.36, 0, 6.29); g.fill() }
    g.strokeStyle = line; g.lineWidth = 5
    for (const [cx, cy] of [[x, y], [x + half, y], [x, y + half], [x + half, y + half]]) { g.beginPath(); g.arc(cx, cy, half * 0.47, 0, 6.29); g.stroke() }
    g.translate(x + half / 2, y + half / 2)
    g.fillStyle = line
    for (let k = 0; k < 2; k++) { g.rotate(Math.PI / 4); g.fillRect(-half * 0.17, -half * 0.17, half * 0.34, half * 0.34) }
    g.fillStyle = (i + j) % 2 ? b : a; g.beginPath(); g.arc(0, 0, half * 0.1, 0, 6.29); g.fill()
    g.restore()
    g.strokeStyle = grout; g.lineWidth = 5; g.strokeRect(x, y, half, half)
    h.strokeStyle = '#4a4a4a'; h.lineWidth = 6; h.strokeRect(x, y, half, half)
  }
  speckle(color.g, size, rand, worn ? 9000 : 4000, worn ? 0.1 : 0.06)
  blotches(color.g, size, rand, worn ? 16 : 7, worn ? 0.14 : 0.06)
  speckle(h, size, rand, 5000, 0.12)
  const finish = (canvas: HTMLCanvasElement, isColor: boolean) => {
    const t = new THREE.CanvasTexture(canvas)
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeatX, repeatZ); t.anisotropy = 8
    t.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace
    return t
  }
  return { map: finish(color.canvas, true), bump: finish(height.canvas, false) }
}
