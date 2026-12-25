// Nội dung đọc được và manh mối của vertical slice.
// Chỉ bổ sung chi tiết trong khung canon của PLAN.md (mục 3.3–3.5); không đổi quan hệ nhân vật hay timeline.

export type ClueId =
  | 'photo-2026' | 'photo-1994' | 'boxes' | 'fusebox'
  | 'hanh-note' | 'meal-1994' | 'toy' | 'ledger-1994'
  | 'meal-2026' | 'ledger-2026' | 'cassette' | 'feather' | 'calling'

export type Clue = { id: ClueId; title: string; source: string; body: string[] }

export const clues: Record<ClueId, Clue> = {
  'boxes': {
    id: 'boxes', title: 'Thùng đồ đang dọn', source: '2026 · Phòng khách',
    body: [
      'Ba thùng giấy, chữ của chính bạn viết bằng bút lông: “Bán”, “Giữ”, “Bỏ”.',
      'Thùng “Giữ” vẫn trống.',
    ],
  },
  'photo-2026': {
    id: 'photo-2026', title: 'Ảnh gia đình', source: '2026 · Phòng khách',
    body: [
      'Ảnh đã bạc màu. Ba người đứng trước cửa nhà: một người đàn ông, một người phụ nữ, một cô bé.',
      'Giữa họ có một khoảng trống, vừa đúng chỗ cho một đứa trẻ.',
    ],
  },
  'photo-1994': {
    id: 'photo-1994', title: 'Ảnh gia đình — bốn người', source: '1994 · Phòng khách',
    body: [
      'Vẫn là bức ảnh ấy, nhưng ở năm này có bốn người.',
      'Cậu bé đứng giữa, một tay nắm vạt áo mẹ. Mặt sau khung ghi bằng bút chì: “Thành, Hạnh, Lan, Minh.”',
    ],
  },
  'fusebox': {
    id: 'fusebox', title: 'Cầu dao hành lang', source: '1994 · Hành lang',
    body: ['Ở năm 1994, chỉ cần gạt giữa đang bật. Hai cần còn lại đều gạt xuống.'],
  },
  'hanh-note': {
    id: 'hanh-note', title: 'Lời nhắn của bà Hạnh', source: '1994 · Khu bếp',
    body: [
      '“Ông ơi, chìa cửa bếp dự phòng tôi cài sau khung ảnh ngoài phòng khách. Đừng để thằng Minh thấy, nó lại mở cửa ra sân sau lúc trưa.”',
      '“Cơm tôi phần trong chạn. Ông sửa xong cái đồng hồ thì ăn đi, đừng để nguội.”',
      '— Hạnh',
    ],
  },
  'meal-1994': {
    id: 'meal-1994', title: 'Mâm cơm', source: '1994 · Khu bếp',
    body: ['Bốn cái bát, bốn đôi đũa. Cơm còn ấm.', 'Không có ai ngồi ở đây, nhưng bạn nghe như vừa có người đứng dậy.'],
  },
  'toy': {
    id: 'toy', title: 'Chiếc xe sắt tây', source: '1994 · Khu bếp',
    body: ['Một chiếc xe đồ chơi bằng sắt tây, sơn đỏ đã tróc ở mũi. Dưới gầm xe có khắc vụng một chữ “M”.'],
  },
  'ledger-1994': {
    id: 'ledger-1994', title: 'Sổ sửa đồng hồ', source: '1994 · Bàn thợ của ông Thành',
    body: [
      'Chữ viết đều, mỗi dòng một chiếc đồng hồ: tên khách, bệnh, ngày hẹn trả.',
      'Dòng cuối chưa khô mực: “Đồng hồ treo phòng khách — chạy đúng. Minh đòi tự lên dây cót. Cho nó làm.”',
    ],
  },
  'meal-2026': {
    id: 'meal-2026', title: 'Bàn ăn trống', source: '2026 · Khu bếp',
    body: ['Mặt bàn phủ bụi. Chỉ còn một cái bát úp ngược.', 'Bạn không nhớ mình đã từng ngồi ăn ở đây hay chưa.'],
  },
  'ledger-2026': {
    id: 'ledger-2026', title: 'Sổ sửa đồng hồ — những trang cuối', source: '2026 · Bàn thợ của ông Thành',
    body: [
      'Những trang sau không còn tên khách. Chữ vẫn đều, nhưng ấn mạnh đến rách giấy.',
      '“Tôi dừng nó lại ở giờ ấy. Còn giờ ấy thì còn thằng bé.”',
      '“Đêm qua có tiếng hỏi tên từng người trong nhà. Tôi không trả lời. Hạnh bảo tôi cho nó chạy lại. Tôi không làm được.”',
    ],
  },
  'cassette': {
    id: 'cassette', title: 'Băng cassette của Thu Hà', source: '2026 · Khu bếp',
    body: [
      'Một cuộn băng trong hộp nhựa nứt. Nhãn viết tay: “Hà. 2007.”',
      'Mặt sau hộp có thêm một dòng: “Đừng ngủ trong phòng cậu Minh.”',
      'Trong nhà không còn máy nào để nghe.',
    ],
  },
  'feather': {
    id: 'feather', title: 'Lông đen', source: '2026 · Khu bếp',
    body: ['Một chiếc lông đen nằm dưới cửa sổ sau.', 'Then cửa vẫn cài từ bên trong.'],
  },
  'calling': {
    id: 'calling', title: 'Tiếng gọi', source: '2026 · Phòng khách',
    body: ['Chiếc đồng hồ đã dừng hơn ba mươi năm vừa tự chạy lại.', 'Từ trên lầu, có ai vừa gọi tên bạn.'],
  },
}

export const clueOrder: ClueId[] = [
  'boxes', 'photo-2026', 'photo-1994', 'fusebox', 'hanh-note', 'meal-1994', 'toy', 'ledger-1994',
  'meal-2026', 'ledger-2026', 'cassette', 'feather', 'calling',
]
