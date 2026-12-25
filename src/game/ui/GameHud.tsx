import type { TimeLayer } from '../data/timeLayers'
import { timeLayers } from '../data/timeLayers'
import type { InteractionTarget } from '../data/interactions'

type Props = { year: TimeLayer; focusedTarget: InteractionTarget | null; locked: boolean; started: boolean; puzzleSolved: boolean; sawFuseboxClue: boolean; message: string; onResume: () => void }

export function GameHud({ year, focusedTarget, locked, started, puzzleSolved, sawFuseboxClue, message, onResume }: Props) {
  const layer = timeLayers[year]
  return <div className="hud">
    <div className="hud-topline">
      <div className="brand"><span className="brand-mark">G</span><span>GIỜ TRÙNG<small>TECHNICAL PROTOTYPE · PHÒNG KHÁCH</small></span></div>
      <div className="year-card"><span className="year-dot" />{layer.label}<small>{layer.subtitle}</small></div>
    </div>
    <div className={`reticle ${focusedTarget ? 'reticle-active' : ''}`}><i /><i /></div>
    {focusedTarget && <div className="interaction-card"><span className="keycap">E</span><span>{focusedTarget === 'clock' ? 'Chạm vào đồng hồ' : sawFuseboxClue ? 'Gạt cầu dao' : 'Quan sát cầu dao'}<small>{focusedTarget === 'clock' ? 'Đổi lớp thời gian' : year === 1994 ? 'Cần gạt giữa đang bật' : sawFuseboxClue ? 'Chọn lại vị trí giữa' : 'Đổi sang 1994 để xem manh mối'}</small></span><span className="interaction-arrow">↵</span></div>}
    {message && <div className="memory-line">{message}</div>}
    {!puzzleSolved && <div className="objective-card"><span className="objective-index">01</span><span>{year === 1994 ? 'Ghi nhớ cần gạt ở giữa đang bật.' : sawFuseboxClue ? 'Gạt cần ở giữa trong năm 2026.' : 'Quay lại, tìm hộp cầu dao bên phải hành lang.'}<small>{year === 1994 ? 'MANH MỐI · CẦU DAO GIỮA' : sawFuseboxClue ? 'ĐỒNG HỒ · E ĐỂ TRỞ VỀ' : 'SAU LƯNG BẠN · ĐỔI NĂM BẰNG ĐỒNG HỒ'}</small></span></div>}
    {puzzleSolved && <div className="objective-card objective-done"><span className="objective-index">✓</span><span>Hành lang đã sáng.<small>ĐÃ KHÔI PHỤC CẦU DAO</small></span></div>}
    {!started && !locked && <div className="start-card"><div className="start-eyebrow">MỘT CĂN NHÀ · HAI THỜI ĐIỂM</div><h1>Giờ trùng<br /><em>giữa im lặng.</em></h1><p>Nhìn quanh căn phòng. Chiếc đồng hồ vẫn đang chờ.</p><div className="start-hint"><span className="mouse-icon">⌖</span> Nhấp vào khung cảnh để bắt đầu</div></div>}
    {started && !locked && <div className="pause-card"><div className="start-eyebrow">TẠM DỪNG</div><h2>Căn nhà vẫn im lặng.</h2><button onClick={onResume}>Tiếp tục <span>↗</span></button><small>ESC · THẢ CHUỘT</small></div>}
    <div className="hud-footer">
      <div className="controls-hint"><span className="keys-mini"><b>W</b><span><b>A</b><b>S</b><b>D</b></span></span><span>DI CHUYỂN</span><span className="hint-divider" /><span className="mouse-mini">◉</span><span>NHÌN</span><span className="hint-divider" /><span className="keycap tiny">SHIFT</span><span>ĐI NHANH</span></div>
      <div className="location-label"><span>●</span> SÀI GÒN&nbsp; / &nbsp;PHÒNG KHÁCH</div>
    </div>
    <div className="edge-vignette" />
  </div>
}
