import * as THREE from 'three'

export type Zone = 'living' | 'hall' | 'kitchen'

/** Trạng thái chạy theo khung hình, dùng chung giữa các system mà không gây re-render React. */
export const runtime = {
  frozen: false,
  kitchenAccessible: false,
  resetPlayer: false,
  zone: 'living' as Zone,
  focused: null as string | null,
  player: new THREE.Vector3(0, 1.65, 2.6),
  debug: typeof window !== 'undefined' && window.location.hash.includes('debug'),
}

export const isPlaying = () => runtime.debug || document.pointerLockElement !== null
