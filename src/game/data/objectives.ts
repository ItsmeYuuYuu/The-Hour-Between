import type { GameState } from '../state/gameState'

export type Objective = { index: string; text: string; hint: string; done?: boolean }

/** Mục tiêu hiển thị = bước đầu tiên chưa xong của chương mở đầu. */
export function getObjective(s: GameState): Objective {
  const past = s.year === 1994
  if (s.finale === 'done') return { index: '✓', text: 'Chương mở đầu đã kết thúc.', hint: 'CÓ THỂ TIẾP TỤC KHÁM PHÁ', done: true }
  if (s.finale === 'calling') return { index: '05', text: 'Chiếc đồng hồ…', hint: 'NÓ ĐANG CHẠY' }
  if (s.finale === 'armed' || s.finale === 'hall') return { index: '05', text: 'Mang cuộn băng quay lại phòng khách.', hint: 'QUA HÀNH LANG' }
  if (!s.hallLit && !s.kitchenOpen) {
    if (past) return { index: '01', text: 'Ghi nhớ cần gạt ở giữa đang bật.', hint: 'MANH MỐI · CẦU DAO GIỮA' }
    return s.sawFuseboxClue
      ? { index: '01', text: 'Gạt cần ở giữa trong năm 2026.', hint: 'HỘP CẦU DAO · HÀNH LANG' }
      : { index: '01', text: 'Quay lại, tìm hộp cầu dao bên phải hành lang.', hint: 'SAU LƯNG BẠN · ĐỔI NĂM BẰNG ĐỒNG HỒ' }
  }
  if (!s.kitchenOpen) {
    if (s.hasKey) return past
      ? { index: '03', text: 'Chìa khóa thuộc về năm 2026. Trở về rồi mở cửa bếp.', hint: 'ĐỒNG HỒ · E ĐỂ TRỞ VỀ' }
      : { index: '03', text: 'Mở cánh cửa bếp ở cuối hành lang.', hint: 'ĐÃ CÓ CHÌA KHÓA ĐỒNG' }
    if (s.knowsKey) return past
      ? { index: '03', text: 'Trở về 2026 và tìm sau khung ảnh gia đình.', hint: 'ĐỒNG HỒ · E ĐỂ TRỞ VỀ' }
      : { index: '03', text: 'Lật khung ảnh gia đình trong phòng khách.', hint: 'LỜI NHẮN CỦA BÀ HẠNH' }
    if (past) return { index: '02', text: 'Ở năm này cửa bếp không khóa. Vào xem chìa được cất ở đâu.', hint: 'CUỐI HÀNH LANG · KHU BẾP' }
    return s.doorTried
      ? { index: '02', text: 'Cửa bếp đã khóa. Năm 1994, cánh cửa ấy có khóa không?', hint: 'ĐỔI NĂM BẰNG ĐỒNG HỒ' }
      : { index: '02', text: 'Cuối hành lang còn một cánh cửa.', hint: 'HÀNH LANG ĐÃ SÁNG' }
  }
  if (past) return { index: '04', text: 'Căn bếp ở 2026 đã mở. Trở về xem còn lại gì.', hint: 'ĐỒNG HỒ · E ĐỂ TRỞ VỀ' }
  const ledger = s.clues.includes('ledger-2026')
  return { index: '04', text: 'Tìm những gì còn sót lại trong bếp.', hint: `SỔ CỦA ÔNG THÀNH ${ledger ? '✓' : '·'}  CUỘN BĂNG ${s.hasCassette ? '✓' : '·'}` }
}
