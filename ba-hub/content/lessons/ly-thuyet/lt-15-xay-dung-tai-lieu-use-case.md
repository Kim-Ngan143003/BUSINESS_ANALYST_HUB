---
id: lt-15
title: "Xây dựng tài liệu Use Case: từ danh sách mục tiêu đến đặc tả đầy đủ"
type: ly-thuyet
stage: 1
order: 15
topic: Cấu trúc tài liệu
level: Cơ bản
duration: 75 phút
tools: [Word, Draw.io]
sources: [OMG, BABOK, —]
tags: [use case, actor-goal list, goal level, fully dressed, extension, tài liệu use case]
summary: Quy trình viết use case theo Alistair Cockburn, ba mức mục tiêu, quy tắc viết bước và đánh số nhánh mở rộng, cấu trúc một tài liệu use case hoàn chỉnh và một mẫu đặc tả đầy đủ cho chức năng chuyển tiền.
---

## Mục tiêu bài học

- Đi đúng trình tự khi viết use case, từ danh sách tác nhân và mục tiêu đến đặc tả đầy đủ.
- Chọn đúng mức mục tiêu cho từng use case.
- Viết bước và nhánh mở rộng rõ ràng, đúng quy ước đánh số.
- Dựng được cấu trúc một tài liệu use case hoàn chỉnh.

Bài này đi tiếp từ bài [Sơ đồ use case UML và đặc tả use case](#/bai/lt-11). Ký hiệu sơ đồ theo UML của OMG [[OMG]]; cách viết phần chữ theo Alistair Cockburn trong *Writing Effective Use Cases* [[—]]; BABOK mô tả use case ở kỹ thuật 10.47 [[BABOK]].

## Trình tự viết use case

Cockburn đưa ra một chuỗi bước để viết use case. Ý chính là **viết từ rộng tới hẹp**: chưa viết chi tiết một use case nào trước khi có danh sách đủ rộng. Diễn giải lại thành 8 bước:

| # | Bước | Sản phẩm |
|---|---|---|
| 1 | Xác định ranh giới hệ thống (cái gì trong, cái gì ngoài) | Danh sách trong/ngoài phạm vi |
| 2 | Liệt kê tác nhân chính (ai có mục tiêu với hệ thống) | Danh sách actor |
| 3 | Liệt kê mục tiêu của từng tác nhân | Danh sách tác nhân – mục tiêu |
| 4 | Viết tóm tắt (brief) 2–3 câu cho mỗi use case | Bản tóm tắt use case |
| 5 | Chọn use case quan trọng, ghi bên liên quan và quan tâm của họ, tiền điều kiện, đảm bảo | Phần đầu của bản đặc tả |
| 6 | Viết luồng chính thành công, khoảng 3 đến 9 bước | Luồng chính |
| 7 | Động não, liệt kê **mọi** điều kiện có thể làm lệch luồng chính | Danh sách điều kiện mở rộng |
| 8 | Viết cách xử lý cho từng điều kiện; tách luồng phức tạp thành use case con | Phần mở rộng hoàn chỉnh |

> [!TIP]
> Bước 7 và bước 8 tách riêng là có lý do. Khi vừa nghĩ điều kiện vừa viết cách xử lý, bạn sẽ mải viết và nghĩ ra ít điều kiện hơn. Liệt kê hết điều kiện trước, sau đó mới viết xử lý.

### Danh sách tác nhân – mục tiêu

| Tác nhân | Mục tiêu | Mức | Ưu tiên |
|---|---|---|---|
| Khách hàng cá nhân | Chuyển tiền liên ngân hàng | Người dùng | Cao |
| Khách hàng cá nhân | Quản lý danh bạ người nhận | Người dùng | Trung bình |
| Khách hàng cá nhân | Tra cứu lịch sử giao dịch | Người dùng | Cao |
| Kiểm soát viên | Xử lý giao dịch chờ đối soát | Người dùng | Cao |
| Khách hàng cá nhân | Quản lý tài chính cá nhân trên app | Tóm tắt | — |
| (dùng chung) | Xác thực giao dịch | Chức năng con | — |

Danh sách này là "mục lục" của tài liệu use case. Cùng PO và nghiệp vụ duyệt danh sách này trước khi viết chi tiết; sửa ở đây rẻ hơn nhiều so với sửa đặc tả đã viết xong.

## Ba mức mục tiêu

Cockburn chia use case theo độ cao của mục tiêu, dùng hình ảnh mặt biển [[—]]:

| Mức | Hình ảnh | Dấu (tùy chọn) | Câu hỏi nhận biết | Ví dụ |
|---|---|---|---|---|
| Tóm tắt (summary) | Diều, mây | `+` | Gồm nhiều mục tiêu người dùng, kéo dài nhiều lần ngồi | Quản lý tài chính cá nhân trên app |
| Người dùng (user goal) | Mặt biển | `!` | Làm xong trong một lần ngồi, xong rồi người dùng thấy đạt mục đích | Chuyển tiền liên ngân hàng |
| Chức năng con (subfunction) | Cá dưới nước | `-` | Chỉ là một phần của mục tiêu lớn hơn, tự nó không ai muốn làm | Xác thực giao dịch, Đăng nhập |

- Phần lớn use case nên ở **mức người dùng**.
- Hỏi **"Vì sao?"** để đi lên mức trên; hỏi **"Làm thế nào?"** để đi xuống mức dưới.
- Chỉ tách thành use case chức năng con khi phần đó được **nhiều use case dùng lại** (ví dụ Xác thực giao dịch).

> [!WARNING]
> Lỗi hay gặp: tạo use case "Nhập số tiền", "Bấm nút Xác nhận". Đó là bước trong một use case, không phải use case.

## Quy tắc viết bước

Các quy tắc dưới đây diễn giải từ hướng dẫn của Cockburn [[—]]:

1. **Câu đơn, chủ ngữ rõ ràng**: "Khách nhập số tiền", "Hệ thống kiểm tra hạn mức". Người đọc luôn biết ai đang làm.
2. **Mỗi bước cho thấy quy trình tiến lên**, không viết những bước không thay đổi gì.
3. **Ghi ý định, không ghi thao tác giao diện**: viết "Khách xác nhận giao dịch", không viết "Khách bấm nút xanh ở góc phải". Chi tiết giao diện để ở phần đặc tả màn hình hoặc FSD.
4. **Viết từ góc nhìn người quan sát bên ngoài**, như đang thuật lại cho người thứ ba.
5. **Dùng "kiểm tra", "xác nhận"** thay cho "nếu… thì…" trong luồng chính. Nhánh "nếu" đưa vào phần mở rộng.
6. **Gọi use case con bằng tên**, gạch chân hoặc in đậm: "Hệ thống thực hiện **Xác thực giao dịch**".
7. Luồng chính nên có **khoảng 3 đến 9 bước**. Dài hơn thường là đang viết quá chi tiết hoặc đang gộp nhiều mục tiêu.

## Quy ước đánh số mở rộng

| Ký hiệu | Nghĩa |
|---|---|
| `3a.` | Điều kiện thứ nhất có thể xảy ra ở bước 3 |
| `3b.` | Điều kiện thứ hai ở bước 3 |
| `3a1.`, `3a2.` | Các bước xử lý cho điều kiện 3a |
| `*a.` | Điều kiện có thể xảy ra ở bất kỳ bước nào (mất kết nối, hết phiên) |
| `2–5a.` | Điều kiện có thể xảy ra từ bước 2 đến bước 5 |

Mỗi nhánh mở rộng phải kết thúc bằng một trong ba cách: **quay về bước nào** của luồng chính, **kết thúc use case thành công**, hoặc **kết thúc use case thất bại**. Ghi rõ ra, đừng để người đọc đoán.

Điều kiện mở rộng nên là thứ **hệ thống phát hiện được**. "Khách đổi ý" là không phát hiện được; "Khách bấm Hủy" thì được.

## Cấu trúc một tài liệu use case

| # | Phần | Nội dung |
|---|---|---|
| 0 | Thông tin tài liệu | Phiên bản, người soạn, người duyệt, lịch sử thay đổi |
| 1 | Giới thiệu | Mục đích, phạm vi, tài liệu tham chiếu |
| 2 | Ranh giới hệ thống | Danh sách trong/ngoài phạm vi, sơ đồ ngữ cảnh |
| 3 | Tác nhân | Bảng mô tả từng tác nhân: là ai, trình độ, tần suất dùng |
| 4 | Sơ đồ use case | Sơ đồ UML tổng thể, có thể chia theo module [[OMG]] |
| 5 | Danh sách tác nhân – mục tiêu | Bảng như ở trên, có mã use case và mức |
| 6 | Đặc tả use case | Mỗi use case một mục, cùng một mẫu |
| 7 | Quy tắc nghiệp vụ | Danh mục quy tắc có mã, use case chỉ tham chiếu |
| 8 | Phụ lục | Thuật ngữ, câu hỏi mở, ma trận truy vết use case – yêu cầu KD |

## Mẫu đặc tả đầy đủ

**UC-05 Chuyển tiền liên ngân hàng** `!`

| Mục | Nội dung |
|---|---|
| Phạm vi | Ứng dụng Mobile Banking (hộp đen) |
| Mức | Mục tiêu người dùng |
| Tác nhân chính | Khách hàng cá nhân |
| Tác nhân hỗ trợ | Core banking; Hệ thống thanh toán liên ngân hàng; Dịch vụ SMS |
| Bên liên quan và quan tâm | **Khách**: tiền tới đúng người, biết ngay kết quả. **Ngân hàng**: tuân thủ quy định xác thực, không chuyển vượt hạn mức. **Kiểm soát viên**: giao dịch lỗi có đủ thông tin để đối soát |
| Tiền điều kiện | Khách đã đăng nhập; có tài khoản thanh toán đang hoạt động |
| Kích hoạt | Khách chọn chuyển tiền đến ngân hàng khác |
| Đảm bảo tối thiểu | Không trừ tiền khi giao dịch chưa được gửi đi; mọi lần thử đều được ghi nhật ký |
| Đảm bảo khi thành công | Tài khoản khách bị trừ tiền và phí; người nhận được ghi có; khách nhận thông báo |

**Luồng chính thành công**

1. Khách chọn tài khoản nguồn, ngân hàng nhận và nhập số tài khoản nhận.
2. Hệ thống truy vấn và hiển thị tên người nhận.
3. Khách nhập số tiền, nội dung và yêu cầu chuyển.
4. Hệ thống kiểm tra số dư, hạn mức và hiển thị thông tin xác nhận kèm phí.
5. Khách xác nhận giao dịch.
6. Hệ thống thực hiện **UC-09 Xác thực giao dịch**.
7. Hệ thống gửi lệnh tới hệ thống thanh toán liên ngân hàng và nhận kết quả thành công.
8. Hệ thống hiển thị kết quả và gửi thông báo biến động số dư.

**Mở rộng**

- \*a. Phiên đăng nhập hết hạn ở bất kỳ bước nào trước bước 7:
  - \*a1. Hệ thống yêu cầu đăng nhập lại; giữ dữ liệu đã nhập. Quay lại bước đang dở.
- 1a. Khách chọn người nhận từ danh bạ: hệ thống điền sẵn ngân hàng và số tài khoản. Tiếp tục bước 2.
- 2a. Không tìm thấy tài khoản nhận:
  - 2a1. Hệ thống báo lỗi. Quay lại bước 1.
- 2b. Hệ thống thanh toán liên ngân hàng không phản hồi:
  - 2b1. Hệ thống báo tạm thời không truy vấn được. Use case kết thúc thất bại.
- 4a. Số dư không đủ: hệ thống báo số dư khả dụng. Quay lại bước 3.
- 4b. Vượt hạn mức còn lại trong ngày: hệ thống báo hạn mức còn lại. Quay lại bước 3.
- 6a. Xác thực thất bại: use case kết thúc thất bại, không trừ tiền.
- 7a. Nhận phản hồi lỗi từ ngân hàng nhận:
  - 7a1. Hệ thống hoàn tiền vào tài khoản nguồn và báo giao dịch không thành công. Use case kết thúc thất bại.
- 7b. Không nhận được phản hồi trong thời gian quy định:
  - 7b1. Hệ thống đặt giao dịch ở trạng thái chờ đối soát và báo khách sẽ nhận kết quả qua SMS. Use case kết thúc (kết quả chờ xác định).

**Biến thể công nghệ và dữ liệu**

- 1'. Số tài khoản nhận có thể được nhập bằng cách quét mã QR.

**Quy tắc liên quan**: BRU-TRF-01 đến 04. **Tần suất**: khoảng 50.000 lần/ngày (giả định). **Câu hỏi mở**: có cho đặt lịch chuyển tiền trong use case này không?

> [!NOTE]
> Để ý luồng chính có 8 bước và không có chữ "nếu" nào. Mọi tình huống lệch đều nằm ở phần mở rộng, có số bước và cách kết thúc rõ ràng. Phần màn hình, trường dữ liệu, mã thông báo nằm ở FSD (bài [Xây dựng tài liệu FSD](#/bai/lt-14)), use case chỉ nói hành vi.

## Danh sách kiểm tra tài liệu use case

- [ ] Có danh sách tác nhân – mục tiêu đã được duyệt trước khi viết chi tiết.
- [ ] Mỗi use case có mức mục tiêu; phần lớn ở mức người dùng.
- [ ] Tên use case là động từ + bổ ngữ, nhìn từ phía tác nhân.
- [ ] Luồng chính 3–9 bước, mỗi bước có chủ ngữ, không có "nếu".
- [ ] Không mô tả thao tác giao diện trong bước.
- [ ] Mọi nhánh mở rộng có số đúng quy ước và cách kết thúc rõ ràng.
- [ ] Đảm bảo tối thiểu và đảm bảo khi thành công được ghi rõ.
- [ ] Sơ đồ UML khớp với danh sách use case và đặc tả.

## Bài tập

- [ ] Lập danh sách tác nhân – mục tiêu cho phân hệ **Quản lý giường bệnh** (ít nhất 10 dòng, có mức).
- [ ] Viết đặc tả đầy đủ cho **Chuyển bệnh nhân sang giường khác**: liệt kê tất cả điều kiện mở rộng trước, rồi mới viết xử lý.
- [ ] Ghép thành một tài liệu use case theo cấu trúc 9 phần ở trên.

## Nguồn tham khảo

- Alistair Cockburn, *Writing Effective Use Cases*, Addison-Wesley, 2001 (chương về phạm vi, ba mức mục tiêu, kịch bản và bước, mở rộng, mẫu fully dressed).
- Object Management Group, *UML 2.5.1*, Chương 18 Use Cases.
- IIBA, *BABOK Guide v3*, kỹ thuật 10.47 (Use Cases and Scenarios).
