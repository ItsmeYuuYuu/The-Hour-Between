import type { Zone } from './runtime'

type Box = { minX: number; maxX: number; minZ: number; maxZ: number }

export const PLAYER_RADIUS = 0.28
export const PLAYER_START = { x: 0, z: 2.6 }
export const HALL_END_Z = 8.52

// Vùng đi được (đã trừ bán kính người chơi).
const LIVING: Box = { minX: -2.8, maxX: 2.8, minZ: -3.7, maxZ: 3.7 }
const DOORWAY: Box = { minX: -0.47, maxX: 0.47, minZ: 3.5, maxZ: 4.6 }
const HALL: Box = { minX: -0.7, maxX: 0.7, minZ: 4.4, maxZ: 8.14 }
const KITCHEN_DOOR: Box = { minX: -0.27, maxX: 0.27, minZ: 8.0, maxZ: 9.0 }
const KITCHEN: Box = { minX: -2.2, maxX: 2.2, minZ: 8.9, maxZ: 12.7 }

// Vật cản (kích thước thật của đồ vật).
const BLOCKERS: Box[] = [
  { minX: -0.95, maxX: 0.95, minZ: -0.55, maxZ: 0.65 }, // bàn trà
  { minX: -2.88, maxX: -2.15, minZ: -0.42, maxZ: 0.54 }, // ghế
  { minX: 2.15, maxX: 2.97, minZ: -2.79, maxZ: -2.11 }, // tủ thấp
  { minX: 2.56, maxX: 3.04, minZ: 1.26, maxZ: 1.74 }, // đèn cây
  { minX: -1.65, maxX: -0.15, minZ: 10.45, maxZ: 11.35 }, // bàn ăn
  { minX: -2.5, maxX: -1.9, minZ: 9.0, maxZ: 10.0 }, // chạn
  { minX: 1.75, maxX: 2.5, minZ: 10.2, maxZ: 12.0 }, // bàn thợ
  { minX: -2.5, maxX: 0.5, minZ: 12.4, maxZ: 13.0 }, // kệ bếp
]

const inside = (b: Box, x: number, z: number, pad = 0) => x > b.minX - pad && x < b.maxX + pad && z > b.minZ - pad && z < b.maxZ + pad
const within = (b: Box, x: number, z: number) => x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ

export function canStand(x: number, z: number, kitchenAccessible: boolean) {
  const walkable = within(LIVING, x, z) || within(DOORWAY, x, z) || within(HALL, x, z)
    || (kitchenAccessible && (within(KITCHEN_DOOR, x, z) || within(KITCHEN, x, z)))
  if (!walkable) return false
  return !BLOCKERS.some((b) => inside(b, x, z, PLAYER_RADIUS))
}

export function zoneAt(z: number): Zone {
  return z < 3.95 ? 'living' : z < HALL_END_Z ? 'hall' : 'kitchen'
}
