---
id: th-05
title: "Vẽ wireframe màn hình trên Balsamiq và Figma"
type: thuc-hanh
stage: 1
order: 5
topic: Thiết kế giao diện
level: Cơ bản
duration: 90 phút
tools: [Balsamiq, Figma]
sources: [BABOK, Tool]
tags: [wireframe, mockup, prototype, Balsamiq, Figma, frame]
summary: Phân biệt wireframe, mockup, prototype; vẽ 3 màn hình luồng OTP bằng Balsamiq, rồi dựng lại trên Figma với frame, auto layout và nối prototype bấm thử được.
---

## Bạn sẽ làm gì?

Vẽ wireframe cho 3 màn hình: **Nhập số điện thoại → Nhập OTP → Xác thực thành công**, trên hai công cụ. Wireframe này sẽ được đính vào story EKYC-3 và trang Confluence ở các bài trước.

## Wireframe, mockup, prototype

BABOK xếp các bản phác giao diện vào kỹ thuật *Prototyping* (10.36), dùng để làm rõ yêu cầu với người dùng trước khi xây thật [[BABOK]].

| | Wireframe | Mockup | Prototype |
|---|---|---|---|
| Mức chi tiết | Khung xương: bố cục, thành phần, nội dung | Gần giống thật: màu, font, hình ảnh | Bấm thử được, có chuyển màn hình |
| Mục đích | Thống nhất **cái gì** nằm trên màn hình | Thống nhất **trông thế nào** | Thử **luồng thao tác** |
| Ai làm chính | BA | Designer | Designer hoặc BA |

> [!TIP]
> BA nên dừng ở wireframe đen trắng. Khi wireframe có màu, mọi người sẽ góp ý về màu thay vì về nội dung và luồng.

## Phần A: Balsamiq

Balsamiq chủ ý trông như vẽ tay để người xem tập trung vào bố cục [[Tool]]. Có bản web (Balsamiq Cloud) và bản cài máy, đều có thời gian dùng thử.

### Các bước

1. Tạo project mới, đặt tên **eKYC OTP**.
2. Thêm wireframe đầu tiên, đặt tên **01 Nhập SĐT**.
3. Dùng **thư viện thành phần (UI Library)** ở phía trên, hoặc ô **Quick Add**: gõ tên thành phần rồi Enter. Thêm lần lượt:
   - `iPhone` (hoặc khung điện thoại) làm nền.
   - `Title` → "Mở tài khoản".
   - `Paragraph` → "Nhập số điện thoại để nhận mã xác thực".
   - `Text Input` → gợi ý "09xx xxx xxx".
   - `Checkbox` → "Tôi đồng ý với điều khoản sử dụng".
   - `Button` → "Tiếp tục".
4. Nhân bản wireframe thành **02 Nhập OTP**: thay ô nhập bằng 6 ô nhỏ, thêm dòng "Gửi lại mã sau 60 giây".
5. Tạo **03 Thành công**: biểu tượng dấu tích, chữ "Xác thực thành công", nút "Tiếp tục quét CCCD".
6. Nối màn hình: chọn nút "Tiếp tục" → trong bảng thuộc tính, mục **Link** chọn wireframe đích. Bấm **Full Screen Presentation** để bấm thử.
7. Xuất: menu Project → **Export** → PNG hoặc PDF.

### Ghi chú trên wireframe

Dùng thành phần **Sticky Note** hoặc **Callout** (vòng tròn số) để đánh dấu và ghi quy tắc: ① chỉ nhận số Việt Nam 10 chữ số; ② nút "Tiếp tục" chỉ sáng khi đã tích đồng ý điều khoản.

## Phần B: Figma

Figma có gói miễn phí đủ để luyện tập [[Tool]].

### Các bước

1. figma.com → **New design file** → đặt tên **eKYC OTP**.
2. Nhấn **F** (hoặc **A**) để chọn công cụ **Frame** → ở bảng bên phải chọn kích thước điện thoại có sẵn (ví dụ iPhone 13/14). Đặt tên frame **01 Nhập SĐT**.
3. Thêm thành phần:
   - **T**: công cụ chữ, gõ tiêu đề và mô tả.
   - **R**: hình chữ nhật, làm ô nhập (bo góc 8, viền xám) và nút (nền đen, chữ trắng).
4. Chọn các thành phần của ô nhập (khung + chữ gợi ý) → **Shift + A** để bật **Auto layout**, giúp khoảng cách tự đều khi sửa chữ.
5. Biến nút thành **component** (Ctrl/Cmd + Alt + K) để dùng lại ở các màn hình sau.
6. Nhân bản frame (Ctrl/Cmd + D) để làm **02 Nhập OTP** và **03 Thành công**.
7. Chuyển sang tab **Prototype** ở bảng bên phải → chọn nút "Tiếp tục" → kéo chấm tròn sang frame kế tiếp → đặt sự kiện **On click**, hành động **Navigate to**.
8. Bấm nút **Present** (biểu tượng ▶) để bấm thử.
9. Xuất ảnh: chọn frame → bảng bên phải mục **Export** → PNG → **Export**.

> [!WARNING]
> Đừng mất thời gian chọn màu, font, icon đẹp. Mục tiêu bài này là luồng và nội dung. Giữ wireframe đen, trắng, xám.

## Đính wireframe vào yêu cầu

- Đính ảnh PNG vào story **EKYC-3** trên Jira.
- Chèn vào mục *User interaction and design* trên trang Confluence **Xác thực OTP**.
- Đặt mã cho từng màn hình (SCR-OTP-01, 02, 03) để dùng trong ma trận truy vết của SRS.

## Bài tập

- [ ] Vẽ 3 màn hình trên Balsamiq, có ghi chú quy tắc, xuất PDF.
- [ ] Dựng lại 3 màn hình trên Figma, nối prototype bấm thử được.
- [ ] Vẽ thêm màn hình lỗi "Nhập sai OTP, còn 2 lần thử" và "Phiên bị khóa 30 phút".
- [ ] Đưa link Figma vào trang Confluence.

## Nguồn tham khảo

- IIBA, *BABOK Guide v3*, kỹ thuật 10.36 (Prototyping).
- Balsamiq, tài liệu hướng dẫn, balsamiq.com/learn.
- Figma Help Center, các bài về Frames, Auto layout, Prototyping, help.figma.com.
