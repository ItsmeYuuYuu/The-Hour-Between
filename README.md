# Giờ Trùng — Technical Prototype

Vertical slice tập trung vào phòng khách và một đoạn hành lang ngắn trong căn nhà cũ ở Sài Gòn. Phạm vi vẫn chỉ dùng hai lớp thời gian 2026/1994.

## Chạy local

```bash
npm install
npm run dev
```

Mở URL Vite hiển thị trong terminal trên trình duyệt desktop. Nhấp vào khung cảnh để khóa chuột và bắt đầu.

## Điều khiển

- `W A S D`: di chuyển
- Chuột: nhìn quanh
- `Shift`: đi nhanh
- `E`: tương tác với đồng hồ khi đang nhìn vào nó
- `E`: gạt cầu dao khi nhìn vào hộp cầu dao
- `Esc`: thả chuột

Đồng hồ đổi giữa 2026 và 1994. Hai trạng thái dùng chung layout, đổi ánh sáng, vật liệu và props. Để giải câu đố: quay lại qua khung cửa vào hành lang, xem cầu dao bên phải ở năm 1994, ghi nhớ cần gạt giữa đang bật, rồi quay về 2026 và gạt đúng vị trí đó. Khi giải xong, đèn hành lang bật và một bóng người thoáng hiện ở cuối hành lang.

## Cấu trúc

- `src/game/scene`: dựng phòng và props
- `src/game/systems`: camera/di chuyển/va chạm và raycast tương tác
- `src/game/data`: dữ liệu palette của lớp thời gian
- `src/game/ui`: HUD và prompt
- `src/app`: state cấp ứng dụng

Scene hiện dùng mesh procedural, chưa import GLB. Sự kiện kinh dị hiện là hình ảnh im lặng; chưa có ambience/audio cue vì gói tạo âm thanh không khả dụng trong môi trường hiện tại. Pointer Lock cần trình duyệt desktop cho phép khóa chuột; browser nhúng dùng khi preview đã chặn API này.
