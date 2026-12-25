import type { GameState } from '../state/gameState'

export type InteractionTarget =
  | 'clock' | 'fusebox' | 'photo' | 'boxes' | 'tv' | 'flashlight' | 'door'
  | 'hanh-note' | 'meal' | 'toy' | 'ledger' | 'radio' | 'cassette' | 'feather'

/** Tên object trong scene: `interact:<target>`. InteractionSystem dò theo tiền tố này. */
export const INTERACT_PREFIX = 'interact:'
export const interactName = (target: InteractionTarget) => `${INTERACT_PREFIX}${target}`

export const interactionRange: Partial<Record<InteractionTarget, number>> = { clock: 2.65 }
export const DEFAULT_RANGE = 2.3

export type Prompt = { title: string; sub: string }

export function getPrompt(target: InteractionTarget, s: GameState): Prompt | null {
  const past = s.year === 1994
  switch (target) {
    case 'clock': return { title: 'Chạm vào đồng hồ', sub: 'Đổi lớp thời gian' }
    case 'fusebox':
      if (past) return { title: 'Quan sát cầu dao', sub: 'Cần gạt giữa đang bật' }
      if (s.hallLit) return { title: 'Cầu dao', sub: 'Đèn hành lang đã có điện' }
      return s.sawFuseboxClue ? { title: 'Gạt cầu dao', sub: 'Chọn lại vị trí giữa' } : { title: 'Quan sát cầu dao', sub: 'Đổi sang 1994 để xem manh mối' }
    case 'photo':
      if (!past && s.knowsKey && !s.hasKey) return { title: 'Lật khung ảnh', sub: 'Bà Hạnh cài chìa khóa ở phía sau' }
      return { title: 'Xem ảnh gia đình', sub: past ? 'Ảnh còn mới' : 'Ảnh đã bạc màu' }
    case 'boxes': return { title: 'Xem thùng đồ', sub: 'Đồ đang dọn dở' }
    case 'tv': return { title: 'Xem tivi', sub: 'Màn hình đang sáng' }
    case 'flashlight': return s.hasFlashlight ? null : { title: 'Nhặt đèn pin', sub: 'F để bật / tắt' }
    case 'door':
      if (past || s.kitchenOpen) return null
      return s.hasKey ? { title: 'Mở khóa cửa bếp', sub: 'Dùng chìa khóa đồng' } : { title: 'Cửa khu bếp', sub: 'Đã khóa' }
    case 'hanh-note': return { title: 'Đọc mảnh giấy', sub: 'Ghim trên cánh chạn' }
    case 'meal': return { title: past ? 'Xem mâm cơm' : 'Xem bàn ăn', sub: past ? 'Cơm còn ấm' : 'Phủ bụi' }
    case 'toy': return { title: 'Xem đồ chơi', sub: 'Nằm dưới chân bàn' }
    case 'ledger': return { title: 'Đọc sổ sửa đồng hồ', sub: past ? 'Mực còn mới' : 'Những trang cuối' }
    case 'radio': return { title: s.radioOn ? 'Tắt radio' : 'Bật radio', sub: 'Radio bán dẫn' }
    case 'cassette': return s.hasCassette ? null : { title: 'Nhặt cuộn băng', sub: 'Nhãn viết tay' }
    case 'feather': return { title: 'Xem vật lạ', sub: 'Dưới cửa sổ sau' }
  }
}
