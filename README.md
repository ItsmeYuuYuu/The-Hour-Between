# Giờ Trùng — Chương mở đầu (vertical slice)

Bản chơi thử first-person trong căn nhà cũ ở Sài Gòn, dùng hai lớp thời gian 2026/1994. Gồm ba khu: phòng khách, hành lang và khu bếp. Chơi hết khoảng 5–10 phút.

## Chạy local

```bash
npm install
npm run dev
```

Mở URL Vite hiển thị trong terminal trên trình duyệt desktop. Nhấp vào khung cảnh để khóa chuột và bắt đầu.

### Bản một file (không cần server)

```bash
npm run build:single
```

Lệnh này tạo `Gio-Trung.html` ở thư mục gốc. Nhấp đúp file để chơi bằng Chrome hoặc Edge.

## Điều khiển

- `W A S D`: di chuyển, `Shift`: đi nhanh
- Chuột: nhìn quanh
- `E`: tương tác / đóng trang đang đọc
- `Tab`: mở, đóng nhật ký (cuộn chuột để xem thêm)
- `F`: bật, tắt đèn pin (sau khi nhặt được)
- `M`: bật, tắt tiếng
- `Esc`: thả chuột, mở menu tạm dừng (âm thanh, mức đồ họa, chơi lại từ đầu)

Tiến trình tự lưu vào `localStorage` của trình duyệt.

## Đồ họa

Mọi thứ vẫn dựng bằng code, không dùng asset ngoài:

- Vật liệu có vân vẽ bằng canvas: tường vữa (bản 2026 có vệt ẩm, mốc, vết nứt), gỗ, gạch bông có bump và độ bóng men.
- Bóng đổ từ bóng đèn trần, phản chiếu môi trường mức thấp, bụi lơ lửng.
- Hậu kỳ: ambient occlusion (N8AO), bloom, hạt phim, vignette, SMAA.

Máy yếu có thể chuyển **Đồ họa: thấp** trong menu tạm dừng để tắt hậu kỳ, bụi và bóng đổ từ đèn trần.

## Luồng chơi (có spoiler)

1. **Cầu dao:** xem hộp cầu dao hành lang ở năm 1994, ghi nhớ cần gạt giữa, rồi gạt đúng cần đó ở 2026. Đèn hành lang sáng và một bóng người thoáng hiện.
2. **Cửa bếp:** ở 2026 cửa cuối hành lang bị khóa. Ở 1994 cửa mở; lời nhắn của bà Hạnh trên cánh chạn cho biết chìa dự phòng cài sau khung ảnh gia đình.
3. **Chìa khóa:** về 2026, lật khung ảnh ở phòng khách để lấy chìa, rồi mở cửa bếp.
4. **Căn bếp 2026:** đọc những trang cuối trong sổ sửa đồng hồ của ông Thành và nhặt cuộn băng của Thu Hà.
5. **Kết chương:** mang cuộn băng quay lại phòng khách. Đèn hành lang tắt, có tiếng gõ trên lầu, chiếc đồng hồ tự chạy lại và có tiếng gọi tên Khang.

Có 13 manh mối để ghi vào nhật ký; không bắt buộc tìm đủ mới kết thúc được chương.

## Cấu trúc

- `src/app`: state cấp ứng dụng, xử lý tương tác và sự kiện
- `src/game/data`: dữ liệu tách khỏi render — lớp thời gian, nội dung manh mối (`story.ts`), prompt tương tác, mục tiêu
- `src/game/state`: reducer trạng thái game, lưu và nạp
- `src/game/scene`: phòng khách và hành lang (`HouseRoom.tsx`), khu bếp (`Kitchen.tsx`), phần dùng chung (`parts.tsx`), vật liệu (`materials.tsx`), bụi và phản chiếu (`Atmosphere.tsx`), hậu kỳ (`Effects.tsx`)
- `src/game/systems`: di chuyển, va chạm (`collision.ts`), raycast tương tác, âm thanh (`audio.ts`), đèn pin, đạo diễn âm thanh và sự kiện kết chương (`Directors.tsx`)
- `src/game/ui`: HUD, trang đọc, nhật ký, menu tạm dừng, màn kết chương
- `scripts/build-single.mjs`: đóng gói bản một file

Thêm vật tương tác mới: đặt `name={interactName('<id>')}` cho object trong scene, khai báo `<id>` và prompt trong `data/interactions.ts`, rồi xử lý trong `interact()` ở `App.tsx`.

## Chi tiết cốt truyện mới thêm — cần duyệt canon

Các chi tiết dưới đây nằm trong khung của `PLAN.md` (mục 3.3–3.5) nhưng chưa có trong tài liệu. Nếu giữ thì nên chép vào `PLAN.md`; nếu không thì sửa trong `src/game/data/story.ts`.

- Ảnh gia đình có bốn người ở 1994 (Thành, Hạnh, Lan, Minh) và chỉ còn ba người ở 2026.
- Bà Hạnh cài chìa cửa bếp dự phòng sau khung ảnh; Minh hay mở cửa ra sân sau lúc trưa.
- Sổ sửa đồng hồ của ông Thành: dòng năm 1994 về việc Minh tự lên dây cót, và những trang cuối về việc dừng đồng hồ và tiếng hỏi tên người trong nhà.
- Cuộn băng của Thu Hà ghi “Hà. 2007.” và “Đừng ngủ trong phòng cậu Minh.”
- Đồng hồ phòng khách dừng ở 12:28 (chỉ là hình ảnh, chưa nêu trong lời văn).
- Chiếc xe sắt tây khắc chữ “M”, chiếc lông đen dưới cửa sổ bếp.

## Kiểm thử đã làm

- `npm run build` (typecheck + build) không lỗi.
- Chơi thử tự động bằng Chrome không giao diện: đi hết luồng từ đầu đến màn kết chương, kiểm tra từng vật tương tác, va chạm (bàn, cửa khóa, đi qua cửa mở), lưu và nạp lại tiến trình; không có lỗi console.
- Chưa kiểm bằng tay: khóa chuột, menu tạm dừng và âm thanh (trình duyệt không giao diện không khóa được chuột và không nghe được tiếng).

## Việc còn thiếu

- Toàn bộ hình khối vẫn là mesh procedural; chưa import GLB. Muốn đồ họa tả thực hơn nữa thì cần model và texture thật đã kiểm license.
- Chưa đo hiệu năng trên GPU thật ở mức đồ họa cao.
- Âm thanh là tiếng tổng hợp bằng WebAudio (`audio.ts`), dùng tạm cho tới khi có gói âm thanh đã kiểm license.
- Chưa có cầu thang, tầng trên và các lớp thời gian 2007, 2015, 2023.
- Chưa có remap phím, cúi người (`Ctrl`) và hệ thống ký ức đánh đổi.
