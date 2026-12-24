---
id: th-01
title: "Vẽ BPMN quy trình mở tài khoản eKYC trên draw.io và Lucidchart"
type: thuc-hanh
stage: 1
order: 1
topic: Mô hình hóa
level: Cơ bản
duration: 90 phút
tools: [Draw.io, Lucidchart]
sources: [OMG, Tool]
tags: [BPMN, draw.io, Lucidchart, pool, lane, gateway, xuất ảnh]
summary: Từng bước bật thư viện BPMN, dựng pool và lane, kéo task, event, gateway, nối luồng, định dạng và xuất file trên draw.io; kèm cách làm tương đương trên Lucidchart.
---

## Bạn sẽ làm gì?

Vẽ quy trình **TO-BE mở tài khoản thanh toán bằng eKYC** theo đúng ký hiệu BPMN 2.0, với 2 pool (Khách hàng, Ngân hàng) và 3 lane trong pool Ngân hàng. Học lại ký hiệu ở bài [BPMN 2.0 căn bản](#/bai/lt-12) nếu cần [[OMG]].

**Cần chuẩn bị**: trình duyệt Chrome hoặc Edge; tài khoản không bắt buộc với draw.io.

## Kết quả cần đạt

```mermaid
flowchart TB
  subgraph KH[Pool: Khách hàng]
    direction LR
    A((Bắt đầu)) --> B[Nhập SĐT<br/>và OTP] --> C[Quét chip<br/>CCCD] --> D[Quay video<br/>khuôn mặt]
    I[Nhận số<br/>tài khoản] --> J(((Kết thúc)))
  end
  subgraph NH[Pool: Ngân hàng]
    direction LR
    E[Đối chiếu<br/>sinh trắc học] --> F{Khớp?}
    F -- Có --> G[Tạo CIF<br/>và tài khoản] --> H[Gửi SMS<br/>xác nhận]
    F -- "Không (3 lần)" --> K[Chuyển hồ sơ<br/>xử lý thủ công] --> L(((Kết thúc)))
  end
  D -. message .-> E
  H -. message .-> I
```

> [!NOTE]
> Hình trên là bản phác logic. Bản bạn vẽ trên draw.io phải dùng đúng hình BPMN: event là vòng tròn, gateway là hình thoi, giữa hai pool là **message flow** nét đứt.

## Phần A: Làm trên draw.io

### Bước 1. Mở draw.io và tạo sơ đồ trống

1. Vào **app.diagrams.net** (hoặc tải bản cài cho máy tính tại drawio.com).
2. Chọn nơi lưu: **Device** để lưu file trên máy, hoặc Google Drive / OneDrive nếu muốn đồng bộ.
3. Chọn **Create New Diagram** → **Blank Diagram** → đặt tên `eKYC-TOBE.drawio` → **Create**.

### Bước 2. Bật thư viện hình BPMN

Theo tài liệu của draw.io, các thư viện hình được bật ở mục **More Shapes** cuối bảng hình bên trái [[Tool]].

1. Bấm **+ More Shapes** ở cuối bảng hình bên trái.
2. Kéo xuống, tích chọn **BPMN** (tên có thể là *BPMN General*, *BPMN Gateways*, *BPMN Events* tùy phiên bản).
3. Bấm **Apply**. Các nhóm hình BPMN xuất hiện ở bảng bên trái.

> [!TIP]
> Cách nhanh hơn: gõ `bpmn` hoặc tên hình (ví dụ `gateway`) vào ô **Search Shapes** ở trên cùng bảng hình. Di chuột lên một hình để xem tên và hình phóng to.

### Bước 3. Dựng pool và lane

1. Trong nhóm BPMN General, kéo hình **Pool** (khung có thanh tên dọc bên trái) vào trang. Đặt tên **Khách hàng**.
2. Kéo thêm một pool nữa đặt bên dưới, tên **Ngân hàng**.
3. Thêm lane vào pool Ngân hàng: chọn pool → kéo hình **Lane** thả vào trong pool. Tạo 3 lane: **Hệ thống eKYC**, **Core banking**, **Vận hành**.
4. Kéo cạnh dưới của pool để đủ chỗ. Bấm đúp vào thanh tên để sửa chữ.

### Bước 4. Đặt event, task, gateway

| Kéo hình | Đặt vào | Chữ |
|---|---|---|
| Start Event (vòng tròn mảnh) | Pool Khách hàng | Muốn mở tài khoản |
| Task × 3 | Pool Khách hàng | Nhập SĐT và OTP · Quét chip CCCD · Quay video khuôn mặt |
| Task | Lane Hệ thống eKYC | Đối chiếu sinh trắc học |
| Exclusive Gateway (hình thoi) | Lane Hệ thống eKYC | Khớp? |
| Task × 2 | Lane Core banking | Tạo CIF và tài khoản · Gửi SMS xác nhận |
| Task | Lane Vận hành | Xử lý hồ sơ thủ công |
| End Event (vòng tròn đậm) × 2 | Cuối mỗi nhánh | Tài khoản đã mở · Chuyển xử lý thủ công |

Bấm đúp vào hình để nhập chữ. Dùng **Ctrl + D** để nhân bản nhanh một task đã định dạng.

### Bước 5. Nối luồng

1. Di chuột lên một hình, các **mũi tên xanh** hiện ra ở 4 phía. Kéo mũi tên tới hình kế tiếp để tạo **sequence flow**.
2. Với luồng **giữa hai pool**: chọn đường nối → ở bảng **Format** bên phải, chuyển sang kiểu nét đứt, đầu mũi tên rỗng, đầu kia là vòng tròn rỗng. Hoặc kéo sẵn hình *Message Flow* trong thư viện BPMN.
3. Trên hai mũi tên ra khỏi gateway, bấm đúp để ghi **Có** và **Không (sau 3 lần)**.

> [!WARNING]
> Kiểm tra lại: **không** có sequence flow (nét liền) nào đi xuyên ranh giới giữa pool Khách hàng và pool Ngân hàng. Đây là lỗi phổ biến nhất [[OMG]].

### Bước 6. Định dạng cho dễ đọc

- Chọn nhiều hình (giữ Shift) → **Arrange → Align** để căn thẳng hàng.
- **Arrange → Distribute** để chia đều khoảng cách.
- Chọn đường nối → ở bảng Format chọn kiểu **Orthogonal** (vuông góc) cho gọn.
- Bật/tắt bảng Format bằng **Ctrl + Shift + P** nếu bị che.

### Bước 7. Lưu và xuất

- **File → Save** (Ctrl + S): lưu file `.drawio` để sửa sau.
- **File → Export as → PNG** để chèn vào Word/Confluence. Tích **Include a copy of my diagram** nếu muốn file PNG mở lại sửa được trong draw.io.
- **File → Export as → SVG** hoặc **PDF** nếu cần in đẹp.

## Phần B: Cách làm tương đương trên Lucidchart

| Việc | Trên Lucidchart |
|---|---|
| Tạo tài liệu | lucid.app → **+ New** → **Lucidchart** → Blank document |
| Bật thư viện BPMN | Mở trình quản lý hình (nút **Shapes** ở đầu bảng hình hoặc **+ More shapes** ở cuối) → tích **BPMN 2.0** → **Use selected shapes** [[Tool]] |
| Pool, lane | Kéo hình **Pool** trong thư viện BPMN 2.0; bảng thuộc tính bên phải cho thêm/bớt lane |
| Nối luồng | Di chuột lên hình, kéo từ chấm đỏ ở cạnh hình sang hình khác |
| Đổi kiểu đường | Chọn đường → thanh công cụ trên cùng → kiểu nét và đầu mũi tên |
| Xuất | **File → Download as** → PNG, PDF, SVG |

> [!NOTE]
> Gói miễn phí của Lucidchart giới hạn số tài liệu có thể chỉnh sửa và số hình trên mỗi tài liệu. draw.io miễn phí hoàn toàn nên hợp để luyện tập. Kiểm tra giới hạn hiện hành trên trang giá của Lucid.

## Bài tập

- [ ] Vẽ xong sơ đồ TO-BE trên draw.io, xuất PNG.
- [ ] Tự chấm theo danh sách kiểm tra ở cuối bài BPMN 2.0 căn bản.
- [ ] Vẽ thêm sơ đồ AS-IS (mở tài khoản tại quầy) và đặt cạnh TO-BE; tô màu vàng các task bị loại bỏ hoặc tự động hóa.
- [ ] Vẽ lại sơ đồ TO-BE trên Lucidchart để làm quen giao diện.

## Nguồn tham khảo

- Object Management Group, *BPMN 2.0.2*, omg.org/spec/BPMN/2.0.2.
- draw.io, "Work with shapes" và "BPMN 2.0 shapes", drawio.com/docs.
- Lucid Community, hướng dẫn bật thư viện BPMN 2.0, community.lucid.co.
