---
id: th-02
title: Vẽ sơ đồ use case UML trên draw.io
type: thuc-hanh
stage: 1
order: 2
topic: Mô hình hóa
level: Cơ bản
duration: 60 phút
tools: [Draw.io]
sources: [OMG, Tool]
tags: [use case, UML, draw.io, include, extend, actor]
summary: Dùng thư viện UML của draw.io để vẽ actor, use case, ranh giới hệ thống và các quan hệ include, extend đúng chiều mũi tên cho ứng dụng ngân hàng số.
---

## Bạn sẽ làm gì?

Vẽ sơ đồ use case cho **ứng dụng ngân hàng số** gồm 3 actor, 7 use case, có quan hệ «include» và «extend» đúng chuẩn UML [[OMG]]. Ôn lý thuyết ở bài [Sơ đồ use case UML](#/bai/lt-11).

## Danh sách cần vẽ

| Actor | Use case liên quan |
|---|---|
| Khách hàng | Đăng nhập, Mở tài khoản, Chuyển tiền, Xem lịch sử giao dịch |
| Dịch vụ eKYC (hệ thống ngoài) | Đối chiếu khuôn mặt |
| Core banking (hệ thống ngoài) | Mở tài khoản, Chuyển tiền |

Quan hệ:

- Mở tài khoản «include» Xác thực OTP
- Mở tài khoản «include» Đối chiếu khuôn mặt
- Xác thực sinh trắc học «extend» Chuyển tiền (khi vượt hạn mức)

## Các bước trên draw.io

### Bước 1. Tạo sơ đồ và mở thư viện UML

1. app.diagrams.net → **Create New Diagram** → Blank → tên `usecase-mobile-banking.drawio`.
2. Thư viện **UML** thường đã bật sẵn ở bảng bên trái. Nếu chưa có: **+ More Shapes** → tích **UML** → **Apply** [[Tool]].

### Bước 2. Vẽ ranh giới hệ thống

1. Kéo một hình chữ nhật lớn vào giữa trang.
2. Bấm đúp, gõ tên **Ứng dụng ngân hàng số**. Ở bảng Format → tab **Text**, đặt vị trí chữ lên trên cùng.
3. Bỏ màu nền (Fill: none) để nhìn thấy các hình bên trong.

### Bước 3. Thêm actor

1. Trong thư viện UML, kéo hình **Actor** (người que) đặt bên **trái** khung cho Khách hàng.
2. Hai hệ thống ngoài (Dịch vụ eKYC, Core banking) đặt bên **phải** khung. Có thể dùng hình người que kèm nhãn «system», hoặc hình chữ nhật có nhãn «system» theo quy ước của nhóm.

> [!TIP]
> Quy ước dễ đọc: actor chính (người khởi động use case) ở bên trái, actor phụ (hệ thống hỗ trợ) ở bên phải.

### Bước 4. Thêm use case

1. Kéo hình **Use Case** (hình elip) vào **trong** khung, gõ tên bằng động từ: *Mở tài khoản*.
2. Chọn hình vừa tạo, nhấn **Ctrl + D** để nhân bản cho các use case còn lại.
3. Sắp các use case theo cột; dùng **Arrange → Align → Center** cho thẳng.

### Bước 5. Nối quan hệ

| Quan hệ | Cách vẽ trên draw.io |
|---|---|
| Association (actor – use case) | Kéo mũi tên xanh từ actor sang use case. Ở bảng Format, đặt cả hai đầu là **None** (đường thẳng không mũi tên) |
| «include» | Nối từ use case gốc **tới** use case được gộp. Kiểu nét **dashed**, đầu mũi tên **open**. Bấm đúp vào đường, gõ `«include»` |
| «extend» | Nối từ use case mở rộng **tới** use case gốc (Xác thực sinh trắc học → Chuyển tiền). Nét đứt, đầu mũi tên open, nhãn `«extend»` |

> [!NOTE]
> Thư viện UML của draw.io có sẵn một số kiểu mũi tên nét đứt đã gắn nhãn. Nếu dùng, nhớ kiểm tra lại **chiều mũi tên** và sửa chữ cho đúng «include» / «extend».

Gõ dấu « » bằng cách sao chép từ bài này, hoặc dùng `<<include>>` nếu bàn phím không gõ được.

### Bước 6. Ghi điều kiện cho extend

Kéo một hình **Note** (tờ giấy gấp góc) trong thư viện UML, ghi: *Điều kiện: giao dịch từ 10 triệu đồng/lần hoặc tổng trên 20 triệu đồng/ngày*. Nối note với đường «extend» bằng một đường chấm.

### Bước 7. Kiểm tra và xuất

- [ ] Mọi use case nằm trong khung hệ thống; mọi actor nằm ngoài khung.
- [ ] Tên use case bắt đầu bằng động từ.
- [ ] Mũi tên «include» chỉ từ gốc tới phần được gộp; «extend» chỉ từ phần mở rộng về gốc.
- [ ] Không nối actor với actor bằng association.
- [ ] **File → Export as → PNG**.

## Bài tập mở rộng

- [ ] Thêm actor **Giao dịch viên** và use case *Duyệt hồ sơ eKYC thủ công*.
- [ ] Thêm quan hệ generalization: *Chuyển tiền trong ngân hàng* và *Chuyển tiền liên ngân hàng* là con của *Chuyển tiền*.
- [ ] Viết đặc tả use case cho *Chuyển tiền* theo mẫu trong bài lý thuyết.

## Nguồn tham khảo

- Object Management Group, *UML 2.5.1*, Chương 18 Use Cases, omg.org/spec/UML.
- draw.io, tài liệu "Work with shapes", drawio.com/docs/manual/shapes.
