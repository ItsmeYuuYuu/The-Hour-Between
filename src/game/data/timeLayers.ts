export type TimeLayer = 1994 | 2026

export const timeLayers: Record<TimeLayer, {
  label: string
  subtitle: string
  ambient: string
  keyLight: string
  fillLight: string
  wall: string
  tile: string
  wood: string
  fog: string
}> = {
  2026: {
    label: '2026', subtitle: 'Hiện tại · căn nhà trống', ambient: '#a4afba',
    keyLight: '#bac6d0', fillLight: '#607082', wall: '#777875', tile: '#85847d', wood: '#594d43', fog: '#252a2d',
  },
  1994: {
    label: '1994', subtitle: 'Ký ức · căn nhà còn người ở', ambient: '#e2b979',
    keyLight: '#f3c77d', fillLight: '#8a9165', wall: '#9a8c6d', tile: '#a89a7c', wood: '#664a34', fog: '#51483b',
  },
}
