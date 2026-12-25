// Âm thanh tổng hợp bằng WebAudio — không dùng file asset.
// Placeholder có kế hoạch thay thế: khi có gói âm thanh đã kiểm license, thay từng hàm bằng sample tương ứng.
import type { TimeLayer } from '../data/timeLayers'
import type { Zone } from './runtime'

type Vec3 = [number, number, number]
type Loop = { gain: GainNode; level: number; stop: () => void }

export const SOUND_POS = {
  clock: [0.48, 2.22, -3.8] as Vec3,
  fusebox: [0.85, 1.48, 4.58] as Vec3,
  hallLight: [0, 2.8, 6.2] as Vec3,
  door: [0, 1.2, 8.5] as Vec3,
  radio: [-1.2, 1.1, 12.6] as Vec3,
  sink: [-2.1, 0.9, 12.6] as Vec3,
  upstairs: [0.4, 4.4, -2.2] as Vec3,
  roof: [1.5, 5, 9] as Vec3,
  street: [-9, 1.5, 1.5] as Vec3,
}

class AudioEngine {
  private ctx: AudioContext | null = null
  private master!: GainNode
  private noise!: AudioBuffer
  private loops = new Map<string, Loop>()
  private muted = false

  /** Gọi trong một thao tác của người chơi (nhấp chuột / phím) để trình duyệt cho phép phát. */
  start() {
    if (this.ctx) { if (this.ctx.state === 'suspended') void this.ctx.resume(); return }
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return
    try {
      const ctx = new Ctor()
      this.ctx = ctx
      this.master = ctx.createGain()
      this.master.gain.value = this.muted ? 0 : 0.9
      const comp = ctx.createDynamicsCompressor()
      this.master.connect(comp); comp.connect(ctx.destination)
      const len = ctx.sampleRate * 2
      this.noise = ctx.createBuffer(1, len, ctx.sampleRate)
      const data = this.noise.getChannelData(0)
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1
    } catch { this.ctx = null }
  }

  get ready() { return this.ctx !== null }

  setMuted(muted: boolean) {
    this.muted = muted
    if (this.ctx) this.master.gain.setTargetAtTime(muted ? 0 : 0.9, this.ctx.currentTime, 0.05)
  }

  setListener(x: number, y: number, z: number, fx: number, fy: number, fz: number) {
    if (!this.ctx) return
    const l = this.ctx.listener
    if (l.positionX) {
      l.positionX.value = x; l.positionY.value = y; l.positionZ.value = z
      l.forwardX.value = fx; l.forwardY.value = fy; l.forwardZ.value = fz
      l.upX.value = 0; l.upY.value = 1; l.upZ.value = 0
    } else { l.setPosition(x, y, z); l.setOrientation(fx, fy, fz, 0, 1, 0) }
  }

  private out(pos?: Vec3): AudioNode {
    const ctx = this.ctx!
    if (!pos) return this.master
    const p = ctx.createPanner()
    p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = 1.4; p.rolloffFactor = 1.25
    if (p.positionX) { p.positionX.value = pos[0]; p.positionY.value = pos[1]; p.positionZ.value = pos[2] } else p.setPosition(pos[0], pos[1], pos[2])
    p.connect(this.master)
    return p
  }

  private burst(o: { pos?: Vec3; dest?: AudioNode; at?: number; dur: number; gain: number; freq: number; q?: number; type?: BiquadFilterType; attack?: number; sweep?: number }) {
    const ctx = this.ctx; if (!ctx) return
    const t = ctx.currentTime + (o.at ?? 0)
    const src = ctx.createBufferSource(); src.buffer = this.noise; src.loop = true
    const f = ctx.createBiquadFilter(); f.type = o.type ?? 'bandpass'; f.frequency.setValueAtTime(o.freq, t); f.Q.value = o.q ?? 1
    if (o.sweep) f.frequency.exponentialRampToValueAtTime(o.sweep, t + o.dur)
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(o.gain, t + (o.attack ?? 0.005)); g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur)
    src.connect(f); f.connect(g); g.connect(o.dest ?? this.out(o.pos))
    src.start(t, Math.random()); src.stop(t + o.dur + 0.05)
  }

  private tone(o: { pos?: Vec3; dest?: AudioNode; at?: number; dur: number; gain: number; freq: number; to?: number; wave?: OscillatorType; attack?: number }) {
    const ctx = this.ctx; if (!ctx) return
    const t = ctx.currentTime + (o.at ?? 0)
    const osc = ctx.createOscillator(); osc.type = o.wave ?? 'sine'; osc.frequency.setValueAtTime(o.freq, t)
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + o.dur)
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(o.gain, t + (o.attack ?? 0.006)); g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur)
    osc.connect(g); g.connect(o.dest ?? this.out(o.pos))
    osc.start(t); osc.stop(t + o.dur + 0.05)
  }

  private loop(name: string, level: number, build: (gain: GainNode) => () => void) {
    const ctx = this.ctx; if (!ctx) return
    let entry = this.loops.get(name)
    if (!entry) {
      if (level <= 0) return
      const gain = ctx.createGain(); gain.gain.value = 0
      entry = { gain, level: 0, stop: build(gain) }
      this.loops.set(name, entry)
    }
    if (entry.level === level) return
    entry.level = level
    entry.gain.gain.setTargetAtTime(level, ctx.currentTime, 0.5)
    if (level <= 0) {
      const dying = entry
      this.loops.delete(name)
      window.setTimeout(() => { dying.stop(); dying.gain.disconnect() }, 2500)
    }
  }

  private noiseLoop(gain: GainNode, type: BiquadFilterType, freq: number, q: number, dest: AudioNode, lfoHz = 0) {
    const ctx = this.ctx!
    const src = ctx.createBufferSource(); src.buffer = this.noise; src.loop = true
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q
    src.connect(f)
    let lfo: OscillatorNode | null = null
    if (lfoHz > 0) {
      const am = ctx.createGain(); am.gain.value = 0.6
      lfo = ctx.createOscillator(); lfo.frequency.value = lfoHz
      const depth = ctx.createGain(); depth.gain.value = 0.4
      lfo.connect(depth); depth.connect(am.gain); lfo.start()
      f.connect(am); am.connect(gain)
    } else f.connect(gain)
    gain.connect(dest); src.start()
    return () => { src.stop(); lfo?.stop() }
  }

  /** Các lớp âm nền theo năm và trạng thái. Gọi lại mỗi khi trạng thái đổi. */
  setScene(s: { year: TimeLayer; hallLit: boolean; radioOn: boolean; clockRunning: boolean }) {
    if (!this.ctx) return
    const past = s.year === 1994
    this.loop('tone-cold', past ? 0 : 0.11, (g) => this.noiseLoop(g, 'lowpass', 170, 0.4, this.master))
    this.loop('tone-warm', past ? 0.07 : 0, (g) => this.noiseLoop(g, 'lowpass', 420, 0.4, this.master))
    this.loop('fan', past ? 0.035 : 0, (g) => this.noiseLoop(g, 'bandpass', 520, 0.9, this.out([0, 3, 0]), 2.7))
    this.loop('hum', s.hallLit ? 0.05 : 0, (g) => {
      const ctx = this.ctx!
      const osc = ctx.createOscillator(); osc.type = 'sawtooth'; osc.frequency.value = 100
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 480
      osc.connect(f); f.connect(g); g.connect(this.out(SOUND_POS.hallLight)); osc.start()
      return () => osc.stop()
    })
    this.loop('radio', past && s.radioOn ? 0.5 : 0, (g) => {
      const ctx = this.ctx!
      const band = ctx.createBiquadFilter(); band.type = 'bandpass'; band.frequency.value = 1500; band.Q.value = 0.9
      band.connect(g); g.connect(this.out(SOUND_POS.radio))
      const hiss = ctx.createGain(); hiss.gain.value = 0.05
      const stopHiss = this.noiseLoop(hiss, 'bandpass', 2400, 0.5, band)
      const scale = [392, 440, 523.25, 587.33, 659.25, 783.99]
      let step = 0
      const play = () => {
        const n = scale[(step * 5 + (step % 3) * 2) % scale.length]; step++
        if (step % 8 === 7) return
        this.tone({ dest: band, freq: n, dur: 0.9, gain: 0.16, wave: 'triangle', attack: 0.04 })
        this.tone({ dest: band, freq: n * 1.006, dur: 0.9, gain: 0.07, wave: 'sine', attack: 0.04 })
      }
      const id = window.setInterval(play, 620)
      return () => { window.clearInterval(id); stopHiss() }
    })
    this.loop('tick', s.clockRunning ? 1 : 0, (g) => {
      const dest = this.out(SOUND_POS.clock); g.connect(dest)
      let beat = 0
      const id = window.setInterval(() => {
        this.burst({ dest: g, dur: 0.035, gain: 0.5, freq: beat++ % 2 ? 2100 : 2700, q: 6 })
      }, 1000)
      return () => window.clearInterval(id)
    })
  }

  footstep(zone: Zone, fast: boolean) {
    const freq = zone === 'hall' ? 260 : zone === 'kitchen' ? 340 : 300
    this.burst({ dur: 0.11, gain: fast ? 0.13 : 0.085, freq: freq * (0.9 + Math.random() * 0.25), q: 1.4, type: 'lowpass' })
    this.burst({ dur: 0.03, gain: 0.03, freq: 1900, q: 2 })
  }
  click(pos: Vec3) { this.burst({ pos, dur: 0.05, gain: 0.7, freq: 1400, q: 3 }); this.tone({ pos, dur: 0.09, gain: 0.35, freq: 190, to: 90 }) }
  shift() {
    this.burst({ dur: 1.1, gain: 0.32, freq: 240, sweep: 3200, q: 2.5, attack: 0.5 })
    this.tone({ dur: 1.3, gain: 0.11, freq: 62, to: 44, attack: 0.3 })
    this.tone({ at: 0.55, dur: 1.4, gain: 0.05, freq: 1320, to: 1310, attack: 0.02 })
  }
  paper() { this.burst({ dur: 0.22, gain: 0.12, freq: 3200, sweep: 5200, q: 0.8, attack: 0.04 }) }
  pickup() { this.tone({ dur: 0.18, gain: 0.09, freq: 520, to: 780 }); this.burst({ dur: 0.08, gain: 0.07, freq: 2600, q: 2 }) }
  key() { [2350, 3120, 2780].forEach((f, i) => this.tone({ at: i * 0.07, dur: 0.22, gain: 0.07, freq: f, wave: 'triangle' })) }
  rattle(pos: Vec3) { [0, 0.09, 0.2].forEach((at) => this.burst({ pos, at, dur: 0.06, gain: 0.5, freq: 900, q: 2 })) }
  creak(pos: Vec3) {
    this.tone({ pos, dur: 1.2, gain: 0.16, freq: 180, to: 330, wave: 'sawtooth', attack: 0.2 })
    this.burst({ pos, dur: 1.2, gain: 0.22, freq: 700, sweep: 1300, q: 9, attack: 0.25 })
    this.click(pos)
  }
  knock(pos: Vec3, times = 3) { for (let i = 0; i < times; i++) { this.tone({ pos, at: i * 0.42, dur: 0.22, gain: 0.9, freq: 105, to: 52 }); this.burst({ pos, at: i * 0.42, dur: 0.05, gain: 0.5, freq: 420, q: 1 }) } }
  wings(pos: Vec3) { for (let i = 0; i < 7; i++) this.burst({ pos, at: i * 0.085 + Math.random() * 0.02, dur: 0.07, gain: 0.55 - i * 0.05, freq: 700 + i * 60, q: 0.9 }) }
  drip(pos: Vec3) { this.tone({ pos, dur: 0.12, gain: 0.4, freq: 1500, to: 620 }) }
  creakFar(pos: Vec3) { this.burst({ pos, dur: 0.7, gain: 0.3, freq: 420, sweep: 300, q: 12, attack: 0.2 }) }
  motorbike() { this.tone({ pos: SOUND_POS.street, dur: 4.5, gain: 0.5, freq: 70, to: 118, wave: 'sawtooth', attack: 1.6 }) }
  flicker(pos: Vec3) { [0, 0.13, 0.31, 0.38, 0.7].forEach((at) => this.burst({ pos, at, dur: 0.05, gain: 0.4, freq: 3400, q: 3 })) }
  /** Tiếng gọi không rõ lời: nhiễu lọc theo formant, hai âm tiết. */
  whisper(pos: Vec3) {
    this.burst({ pos, dur: 0.2, gain: 0.9, freq: 2600, sweep: 1500, q: 3, attack: 0.03 })
    this.burst({ pos, at: 0.16, dur: 0.75, gain: 1.1, freq: 900, sweep: 1250, q: 5, attack: 0.12 })
    this.burst({ pos, at: 0.2, dur: 0.7, gain: 0.5, freq: 2300, sweep: 1900, q: 6, attack: 0.15 })
  }
  sting() {
    this.tone({ dur: 4.2, gain: 0.2, freq: 55, to: 49, wave: 'sawtooth', attack: 0.9 })
    this.tone({ dur: 4.2, gain: 0.16, freq: 58.3, to: 51, wave: 'sawtooth', attack: 0.9 })
    this.burst({ dur: 3.6, gain: 0.08, freq: 3800, sweep: 5200, q: 14, attack: 1.4 })
  }
}

export const audio = new AudioEngine()
