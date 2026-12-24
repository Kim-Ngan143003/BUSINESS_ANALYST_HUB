---
id: lt-11
title: Sơ đồ use case UML và đặc tả use case
type: ly-thuyet
stage: 1
order: 11
topic: Mô hình hóa
level: Cơ bản
duration: 55 phút
tools: [Draw.io]
sources: [OMG, BABOK, —]
tags: [use case, UML, actor, include, extend, đặc tả use case]
summary: Các thành phần của sơ đồ use case theo UML 2.5, khác biệt giữa include và extend, và mẫu đặc tả use case với luồng chính, luồng thay thế, luồng ngoại lệ.
---

## Mục tiêu bài học

- Đọc và vẽ đúng ký hiệu sơ đồ use case UML.
- Phân biệt quan hệ «include» và «extend».
- Viết đặc tả use case đầy đủ với luồng chính và các nhánh.

## Use case là gì?

Use case mô tả **một mục tiêu** mà một tác nhân (actor) đạt được khi tương tác với hệ thống, kèm chuỗi bước để đạt mục tiêu đó. BABOK trình bày ở kỹ thuật 10.47 *Use Cases and Scenarios* [[BABOK]]. Ký hiệu sơ đồ do đặc tả UML của OMG quy định, bản hiện hành là UML 2.5.1 [[OMG]].

Một use case có hai phần:

1. **Sơ đồ use case**: bức tranh tổng thể, ai dùng hệ thống để làm gì.
2. **Đặc tả use case**: phần chữ mô tả chi tiết từng use case. Phần này mới là nơi chứa yêu cầu.

## Ký hiệu trên sơ đồ

| Ký hiệu | Hình vẽ | Ý nghĩa |
|---|---|---|
| Actor (tác nhân) | Hình người que | Người, vai trò hoặc hệ thống bên ngoài tương tác với hệ thống |
| Use case | Hình elip có tên | Một mục tiêu người dùng đạt được. Đặt tên bằng **động từ + bổ ngữ**: "Mở tài khoản" |
| Subject (ranh giới hệ thống) | Hình chữ nhật bao quanh các use case | Phạm vi của hệ thống đang mô tả |
| Association | Đường thẳng nối actor và use case | Actor tham gia vào use case |
| «include» | Mũi tên nét đứt, từ use case gốc **tới** use case được gộp | Use case gốc **luôn luôn** dùng use case được gộp |
| «extend» | Mũi tên nét đứt, từ use case mở rộng **tới** use case gốc | Use case mở rộng **chỉ chạy khi có điều kiện** |
| Generalization | Mũi tên tam giác rỗng | Quan hệ cha – con giữa các actor hoặc use case |

> [!WARNING]
> Lỗi hay gặp nhất là vẽ ngược chiều mũi tên «extend». Mẹo nhớ: mũi tên luôn chỉ **về phía use case biết ít hơn về use case kia**. Use case gốc không cần biết có phần mở rộng, nên mũi tên «extend» chỉ về use case gốc.

## Ví dụ: ứng dụng ngân hàng số

```mermaid
flowchart LR
  KH([👤 Khách hàng])
  EK([⚙ Dịch vụ eKYC])
  subgraph HT[Ứng dụng ngân hàng số]
    UC1((Mở tài khoản))
    UC2((Xác thực OTP))
    UC3((Đối chiếu khuôn mặt))
    UC4((Chuyển tiền))
    UC5((Xác thực sinh trắc học))
  end
  KH --- UC1
  KH --- UC4
  UC1 -. «include» .-> UC2
  UC1 -. «include» .-> UC3
  UC5 -. «extend» .-> UC4
  UC3 --- EK
```

> [!NOTE]
> Sơ đồ trên vẽ bằng công cụ flowchart nên chỉ mô phỏng ký hiệu UML. Bài thực hành sẽ vẽ đúng ký hiệu chuẩn trên draw.io. Ở đây «extend» thể hiện: khi chuyển tiền vượt hạn mức quy định thì mới phải xác thực sinh trắc học.

## Đặc tả use case

Mẫu dưới đây dựa trên dạng "đầy đủ" (fully dressed) do Alistair Cockburn đề xuất, đã rút gọn cho hợp với dự án thực tế [[—]].

| Mục | Nội dung ví dụ |
|---|---|
| Mã, tên | UC-01 Mở tài khoản thanh toán |
| Mục tiêu | Khách hàng có tài khoản thanh toán dùng được ngay |
| Actor chính | Khách hàng cá nhân |
| Actor phụ | Dịch vụ eKYC, Core banking, Dịch vụ SMS |
| Bên liên quan và quan tâm | Pháp chế: tuân thủ quy định nhận biết khách hàng. Vận hành: hồ sơ lỗi phải có hướng xử lý |
| Điều kiện kích hoạt | Khách chọn "Mở tài khoản" trên màn hình chào |
| Tiền điều kiện | Khách đã cài app; điện thoại có NFC và camera |
| Hậu điều kiện thành công | Tài khoản được tạo trên core banking; khách nhận SMS số tài khoản |
| Đảm bảo tối thiểu | Nếu thất bại, không có dữ liệu khách nào bị lưu dở dang ngoài nhật ký |

**Luồng chính**

1. Khách nhập số điện thoại.
2. Hệ thống thực hiện UC-02 Xác thực OTP.
3. Khách áp CCCD vào điện thoại; hệ thống đọc dữ liệu chip.
4. Hệ thống thực hiện UC-03 Đối chiếu khuôn mặt.
5. Khách bổ sung thông tin (nghề nghiệp, địa chỉ liên hệ) và đồng ý điều khoản.
6. Hệ thống gửi yêu cầu tạo tài khoản sang core banking.
7. Hệ thống hiển thị số tài khoản và gửi SMS xác nhận.

**Luồng thay thế**

- 3a. Điện thoại không có NFC: hệ thống hướng dẫn chụp hai mặt CCCD, tiếp tục bước 4.
- 5a. Khách muốn chọn số tài khoản đẹp: chuyển sang UC-06, sau đó quay lại bước 6.

**Luồng ngoại lệ**

- 4a. Đối chiếu không đạt sau 3 lần: hệ thống dừng luồng, hiển thị hướng dẫn ra quầy. Kết thúc use case.
- 6a. Core banking không phản hồi trong 30 giây: hệ thống lưu hồ sơ ở trạng thái "Chờ tạo", thông báo sẽ gửi SMS khi xong.

**Quy tắc nghiệp vụ**: BRU-01, BRU-02 (tham chiếu BRD).

## Use case hay user story?

| | Use case | User story |
|---|---|---|
| Độ chi tiết | Đủ luồng chính và mọi nhánh | Ngắn, chi tiết bổ sung qua trao đổi và acceptance criteria |
| Hợp với | Hệ thống nhiều luồng phức tạp, cần tài liệu đầy đủ | Nhóm Agile, làm dần theo Sprint |

Hai cách này dùng chung được. Nhiều nhóm vẽ sơ đồ use case để nhìn tổng thể, rồi viết user story cho từng phần để đưa vào backlog.

## Bài tập

- [ ] Vẽ sơ đồ use case cho phân hệ "Quản lý giường bệnh" với ít nhất 3 actor và 6 use case, có 1 «include» và 1 «extend».
- [ ] Viết đặc tả đầy đủ cho use case "Chuyển giường cho bệnh nhân".
- [ ] Tìm 3 lỗi trong sơ đồ use case của một bạn học hoặc một mẫu trên mạng.

## Nguồn tham khảo

- Object Management Group, *Unified Modeling Language (UML) 2.5.1*, Chương 18 (Use Cases), omg.org/spec/UML.
- IIBA, *BABOK Guide v3*, kỹ thuật 10.47 (Use Cases and Scenarios).
- Alistair Cockburn, *Writing Effective Use Cases*, Addison-Wesley, 2001.
