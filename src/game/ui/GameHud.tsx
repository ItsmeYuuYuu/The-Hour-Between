import { useEffect, useRef } from 'react'
import { clueOrder, clues, type ClueId } from '../data/story'
import type { Prompt } from '../data/interactions'
import { getObjective } from '../data/objectives'
import { timeLayers } from '../data/timeLayers'
import type { GameState } from '../state/gameState'
import type { Zone } from '../systems/runtime'

const ZONE_LABEL: Record<Zone, string> = { living: 'PHÒNG KHÁCH', hall: 'HÀNH LANG', kitchen: 'KHU BẾP' }

type Props = {
  state: GameState
  prompt: Prompt | null
  locked: boolean
  started: boolean
  resumed: boolean
  message: string
  zone: Zone
  reading: ClueId | null
  journalOpen: boolean
  showEnd: boolean
  onResume: () => void
  onReset: () => void
  onToggleMute: () => void
  onToggleQuality: () => void
  onContinue: () => void
}

function Journal({ state }: { state: GameState }) {
  const found = clueOrder.filter((id) => state.clues.includes(id))
  const items = [state.hasFlashlight && 'Đèn pin', state.hasKey && (state.kitchenOpen ? 'Chìa khóa đồng (đã dùng)' : 'Chìa khóa đồng'), state.hasCassette && 'Băng cassette “Hà. 2007.”'].filter(Boolean) as string[]
  const list = useRef<HTMLDivElement>(null)
  useEffect(() => {
    // Khi chuột đang bị khóa, sự kiện cuộn không tới được danh sách nên phải tự cuộn.
    const wheel = (event: WheelEvent) => { if (list.current) list.current.scrollTop += event.deltaY }
    window.addEventListener('wheel', wheel, { passive: true })
    return () => window.removeEventListener('wheel', wheel)
  }, [])
  return <div className="journal-panel">
    <div className="start-eyebrow">NHẬT KÝ · {found.length}/{clueOrder.length} MANH MỐI</div>
    <div className="journal-items">{items.length ? items.map((item) => <span key={item}>{item}</span>) : <span className="is-empty">Chưa mang theo gì</span>}</div>
    <div className="journal-list" ref={list}>
      {found.length === 0 && <p className="journal-empty">Chưa có gì để ghi lại. Hãy nhìn kỹ những đồ vật trong nhà.</p>}
      {found.map((id) => <article key={id}>
        <h3>{clues[id].title}<small>{clues[id].source}</small></h3>
        {clues[id].body.map((line) => <p key={line}>{line}</p>)}
      </article>)}
    </div>
    <small className="panel-foot">TAB · ĐÓNG NHẬT KÝ &nbsp;·&nbsp; CUỘN CHUỘT ĐỂ XEM THÊM</small>
  </div>
}

export function GameHud({ state, prompt, locked, started, resumed, message, zone, reading, journalOpen, showEnd, onResume, onReset, onToggleMute, onToggleQuality, onContinue }: Props) {
  const layer = timeLayers[state.year]
  const objective = getObjective(state)
  const playing = locked && !reading && !journalOpen && !showEnd
  const clue = reading ? clues[reading] : null
  return <div className="hud">
    <div className="hud-topline">
      <div className="brand"><span className="brand-mark">G</span><span>GIỜ TRÙNG<small>CHƯƠNG MỞ ĐẦU · {ZONE_LABEL[zone]}</small></span></div>
      <div className="year-card"><span className="year-dot" />{layer.label}<small>{layer.subtitle}</small></div>
    </div>
    <div className={`reticle ${prompt && playing ? 'reticle-active' : ''}`}><i /><i /></div>
    {prompt && playing && <div className="interaction-card"><span className="keycap">E</span><span>{prompt.title}<small>{prompt.sub}</small></span><span className="interaction-arrow">↵</span></div>}
    {message && !reading && <div className="memory-line">{message}</div>}
    {started && !showEnd && <div className={`objective-card ${objective.done ? 'objective-done' : ''}`}><span className="objective-index">{objective.index}</span><span>{objective.text}<small>{objective.hint}</small></span></div>}
    {clue && <div className="reader-card">
      <div className="start-eyebrow">{clue.source.toUpperCase()}</div>
      <h2>{clue.title}</h2>
      {clue.body.map((line) => <p key={line}>{line}</p>)}
      <small className="panel-foot"><span className="keycap tiny">E</span> ĐÓNG · ĐÃ GHI VÀO NHẬT KÝ</small>
    </div>}
    {journalOpen && !reading && !showEnd && <Journal state={state} />}
    {!started && !locked && <div className="start-card"><div className="start-eyebrow">MỘT CĂN NHÀ · HAI THỜI ĐIỂM</div><h1>Giờ trùng<br /><em>giữa im lặng.</em></h1><p>Bạn về dọn căn nhà cũ trước khi bán. Chiếc đồng hồ trên tường đã dừng từ rất lâu, và nó vẫn đang chờ.</p><div className="start-hint"><span className="mouse-icon">⌖</span> Nhấp vào khung cảnh để {resumed ? 'chơi tiếp' : 'bắt đầu'}</div>{resumed && <div className="start-note">ĐÃ KHÔI PHỤC TIẾN TRÌNH LẦN TRƯỚC</div>}</div>}
    {started && !locked && !showEnd && <div className="pause-card"><div className="start-eyebrow">TẠM DỪNG</div><h2>Căn nhà vẫn im lặng.</h2><button onClick={onResume}>Tiếp tục <span>↗</span></button><div className="pause-actions"><button onClick={onToggleMute}>Âm thanh: {state.muted ? 'tắt' : 'bật'}</button><button onClick={onToggleQuality}>Đồ họa: {state.quality === 'high' ? 'cao' : 'thấp'}</button></div><div className="pause-actions"><button onClick={onReset}>Chơi lại từ đầu</button></div><small>ESC · THẢ CHUỘT &nbsp;·&nbsp; TIẾN TRÌNH TỰ LƯU</small></div>}
    {showEnd && <div className="pause-card end-card"><div className="start-eyebrow">HẾT CHƯƠNG MỞ ĐẦU</div><h2>Có ai vừa gọi tên bạn.</h2><p>Chiếc đồng hồ đã chạy lại. Tiếng gọi vọng xuống từ căn phòng trên lầu, căn phòng mà cuộn băng dặn đừng ngủ lại.</p><div className="end-stat"><b>{state.clues.length}/{clueOrder.length}</b> manh mối đã ghi &nbsp;·&nbsp; <b>{state.shifts}</b> lần đổi năm</div><button onClick={onContinue}>Tiếp tục khám phá <span>↗</span></button><div className="pause-actions"><button onClick={onReset}>Chơi lại từ đầu</button></div><small>CÁC CHƯƠNG SAU CHƯA CÓ TRONG BẢN NÀY</small></div>}
    <div className="hud-footer">
      <div className="controls-hint"><span className="keys-mini"><b>W</b><span><b>A</b><b>S</b><b>D</b></span></span><span>DI CHUYỂN</span><span className="hint-divider" /><span className="keycap tiny">SHIFT</span><span>ĐI NHANH</span><span className="hint-divider" /><span className="keycap tiny">E</span><span>TƯƠNG TÁC</span><span className="hint-divider" /><span className="keycap tiny">TAB</span><span>NHẬT KÝ</span>{state.hasFlashlight && <><span className="hint-divider" /><span className="keycap tiny">F</span><span>ĐÈN PIN</span></>}<span className="hint-divider" /><span className="keycap tiny">M</span><span>{state.muted ? 'BẬT TIẾNG' : 'TẮT TIẾNG'}</span></div>
      <div className="location-label"><span>●</span> SÀI GÒN&nbsp; / &nbsp;{ZONE_LABEL[zone]}</div>
    </div>
    <div className="edge-vignette" />
  </div>
}
