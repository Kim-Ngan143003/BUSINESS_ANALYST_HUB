---
id: lt-09
title: Cấu trúc tài liệu SRS theo ISO/IEC/IEEE 29148
type: ly-thuyet
stage: 1
order: 9
topic: Cấu trúc tài liệu
level: Cơ bản
duration: 55 phút
tools: [Word, Confluence]
sources: [ISO, BABOK, —]
tags: [SRS, đặc tả yêu cầu phần mềm, FRD, mẫu tài liệu, truy vết]
summary: Dàn ý SRS gợi ý trong ISO/IEC/IEEE 29148:2018, nội dung từng mục, cách viết một chức năng hoàn chỉnh và ma trận truy vết từ BRD xuống SRS.
---

## Mục tiêu bài học

- Nắm dàn ý SRS trong ISO/IEC/IEEE 29148:2018.
- Biết viết gì vào từng mục, đặc biệt là mục yêu cầu chức năng.
- Lập được ma trận truy vết từ yêu cầu kinh doanh xuống yêu cầu phần mềm.

## SRS là gì?

**SRS** (Software Requirements Specification) mô tả **phần mềm phải làm gì** và **phải đạt chất lượng thế nào** để đáp ứng các yêu cầu kinh doanh đã nêu trong BRD. SRS là căn cứ để đội phát triển xây dựng và đội kiểm thử viết ca kiểm thử.

ISO/IEC/IEEE 29148 (bản đầu năm 2011, bản hiện hành 2018) đã thay thế tiêu chuẩn cũ IEEE 830-1998. Nếu bạn gặp mẫu SRS "theo IEEE 830" thì đó là mẫu đời cũ [[ISO]].

> [!NOTE]
> Nhiều công ty Việt Nam gọi tài liệu này là **FRD** (Functional Requirements Document) hoặc "tài liệu đặc tả chức năng". Tên khác nhau nhưng mục đích giống nhau: mô tả yêu cầu giải pháp ở mức đủ chi tiết để làm [[—]].

## Dàn ý SRS theo 29148:2018

Diễn giải lại dàn ý gợi ý ở mục 8.5.2 của tiêu chuẩn [[ISO]]:

```text
1. Giới thiệu
   1.1 Mục đích
   1.2 Phạm vi
   1.3 Tổng quan sản phẩm
       1.3.1 Bối cảnh sản phẩm (giao diện hệ thống, người dùng, phần cứng,
             phần mềm, truyền thông; ràng buộc bộ nhớ; vận hành; điều chỉnh theo địa điểm)
       1.3.2 Chức năng sản phẩm (tóm tắt)
       1.3.3 Đặc điểm người dùng
       1.3.4 Giới hạn
   1.4 Định nghĩa
2. Tài liệu tham chiếu
3. Yêu cầu cụ thể
   3.1 Chức năng
   3.2 Yêu cầu hiệu năng
   3.3 Yêu cầu về khả năng sử dụng
   3.4 Yêu cầu giao diện
   3.5 Yêu cầu cơ sở dữ liệu logic
   3.6 Ràng buộc thiết kế
   3.7 Thuộc tính hệ thống phần mềm (tin cậy, bảo mật, bảo trì…)
   3.8 Thông tin hỗ trợ
4. Kiểm chứng (cách kiểm chứng tương ứng với từng mục ở phần 3)
5. Phụ lục
   5.1 Giả định và phụ thuộc
   5.2 Từ viết tắt
```

## Viết gì vào từng phần?

| Mục | Nội dung cần có | Ví dụ |
|---|---|---|
| 1.2 Phạm vi | Tên phần mềm, làm gì và không làm gì, lợi ích, liên kết tới mục tiêu trong BRD | Module eKYC trên app iOS/Android, không gồm màn hình quản trị nội bộ |
| 1.3.1 Bối cảnh | Sơ đồ ngữ cảnh: hệ thống này nằm đâu, nói chuyện với hệ thống nào | App ↔ API Gateway ↔ Core banking, dịch vụ eKYC, dịch vụ SMS |
| 1.3.3 Người dùng | Nhóm người dùng, trình độ, tần suất dùng | Khách cá nhân 18–60 tuổi, dùng điện thoại hằng ngày |
| 1.3.4 Giới hạn | Quy định, chính sách, giới hạn phần cứng | Bắt buộc điện thoại có NFC để đọc chip CCCD |
| 3.1 Chức năng | Mỗi chức năng một mục con, có mã (xem mẫu dưới) | FR-EKYC-01 Đọc chip CCCD |
| 3.2 Hiệu năng | Thời gian phản hồi, số người dùng đồng thời, khối lượng dữ liệu | 95% lượt đối chiếu khuôn mặt dưới 3 giây |
| 3.4 Giao diện | Giao diện người dùng, giao diện với hệ thống khác (API, định dạng, tần suất) | API tạo CIF: JSON, đồng bộ, thời gian chờ tối đa 5 giây |
| 3.5 CSDL logic | Thực thể, thuộc tính chính, quan hệ, thời gian lưu | Hồ sơ eKYC lưu tối thiểu theo thời hạn quy định của pháp luật |
| 3.7 Thuộc tính | Tin cậy, sẵn sàng, bảo mật, bảo trì, linh hoạt (đối chiếu ISO/IEC 25010) | Mã hóa ảnh CCCD khi lưu |
| 4 Kiểm chứng | Mỗi yêu cầu được kiểm bằng cách nào: kiểm thử, phân tích, kiểm tra tài liệu, trình diễn | FR-EKYC-01: kiểm thử chức năng trên 5 dòng điện thoại |

## Mẫu đặc tả một chức năng

```text
FR-EKYC-03  Đối chiếu khuôn mặt với ảnh trong chip CCCD
Ưu tiên: Bắt buộc        Nguồn: BR-01, BRU-02        Trạng thái: Đã duyệt

Mô tả:
  Sau khi đọc chip CCCD thành công, hệ thống phải yêu cầu khách quay video
  khuôn mặt và gửi sang dịch vụ eKYC để đối chiếu với ảnh trong chip.

Đầu vào:  Ảnh chân dung từ chip; video khuôn mặt 3–5 giây.
Xử lý:
  1. Hệ thống phải kiểm tra người thật (liveness) trước khi đối chiếu.
  2. Hệ thống phải gửi dữ liệu tới dịch vụ eKYC qua kết nối mã hóa.
  3. Nếu điểm khớp ≥ ngưỡng cấu hình: chuyển sang bước khai thông tin bổ sung.
  4. Nếu điểm khớp < ngưỡng: cho thử lại, tối đa 3 lần.
  5. Sau 3 lần không đạt: hệ thống phải dừng luồng và hiển thị hướng dẫn ra quầy.
Đầu ra:   Kết quả đối chiếu (Đạt / Không đạt), điểm khớp, mã giao dịch eKYC.
Thông báo lỗi: MSG-EKYC-07 "Khuôn mặt chưa khớp với ảnh trên CCCD. Bạn còn {n} lần thử."
Quy tắc liên quan: BRU-02
Kiểm chứng: Kiểm thử (TC-EKYC-03-01 đến 03-06)
```

## Ma trận truy vết

Truy vết (traceability) là việc nối mỗi yêu cầu với nguồn gốc và với nơi nó được thực hiện, kiểm thử. BABOK đặt việc này trong task 5.1 [[BABOK]].

| Yêu cầu KD | Yêu cầu phần mềm | Thiết kế / màn hình | Ca kiểm thử |
|---|---|---|---|
| BR-01 Mở tài khoản không cần ra quầy | FR-EKYC-01, 02, 03, 04 | SCR-01 đến SCR-06 | TC-EKYC-01-xx đến 04-xx |
| BR-02 Thời gian mở ≤ 7 phút | NFR-PERF-01, 02 | — | TC-PERF-01, 02 |

Có ma trận này, khi một yêu cầu kinh doanh thay đổi, bạn biết ngay chức năng, màn hình và ca kiểm thử nào bị ảnh hưởng.

> [!TIP]
> Trong dự án Agile, SRS thường không viết thành một file dày. Phần chức năng nằm trong user story và acceptance criteria trên Jira; phần phi chức năng, giao diện, dữ liệu viết thành các trang Confluence. Dàn ý 29148 vẫn rất hữu ích để **kiểm tra không bỏ sót** mục nào.

## Bài tập

- [ ] Dựng mẫu SRS trong Word theo dàn ý trên, có sẵn bảng lịch sử phiên bản và bảng thuật ngữ.
- [ ] Viết đặc tả 3 chức năng của module "Cấp phát vật tư cho khoa" theo mẫu FR ở trên.
- [ ] Lập ma trận truy vết cho 3 chức năng đó.

## Nguồn tham khảo

- ISO/IEC/IEEE 29148:2018, mục 8.5 (Software requirements specification, dàn ý mẫu ở 8.5.2) và 9.6 (nội dung SRS).
- IIBA, *BABOK Guide v3*, mục 5.1 (Trace Requirements), 7.1 (Specify and Model Requirements).
