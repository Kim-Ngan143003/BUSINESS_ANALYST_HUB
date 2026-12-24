---
id: lt-18
title: "Xác định phạm vi, phân tích tác động và các hệ thống liên quan"
type: ly-thuyet
stage: 2
order: 2
topic: Phân tích chiến lược
level: Trung cấp
duration: 60 phút
tools: [Draw.io, Excel]
sources: [BABOK, —]
tags: [phạm vi, scope, context diagram, impact analysis, phân tích tác động, interface, hệ thống liên quan]
summary: Cách khoanh phạm vi bằng danh sách trong/ngoài và sơ đồ ngữ cảnh, phân tích tác động của một yêu cầu lên quy trình, hệ thống, dữ liệu, báo cáo, con người và quy định, và lập danh sách giao tiếp giữa các hệ thống.
---

## Mục tiêu bài học

- Khoanh phạm vi của một yêu cầu rõ ràng, có cả phần "ngoài phạm vi".
- Vẽ sơ đồ ngữ cảnh để thấy các hệ thống liên quan.
- Phân tích tác động của yêu cầu theo một danh mục đủ rộng.
- Lập danh sách giao tiếp giữa các hệ thống để làm việc với đội kỹ thuật.

## Tình huống mẫu

Khối Bán lẻ gửi yêu cầu: **"Cho khách tự đổi hạn mức chuyển tiền trong ngày trên app."** Nghe như một màn hình nhỏ. Bài này sẽ cho thấy nó chạm tới bao nhiêu thứ.

## Bước 1: Khoanh phạm vi

BABOK mô tả việc xác định ranh giới bằng kỹ thuật 10.41 *Scope Modelling* [[BABOK]]. Hai công cụ đơn giản nhất là danh sách trong/ngoài phạm vi và sơ đồ ngữ cảnh.

| Trong phạm vi | Ngoài phạm vi |
|---|---|
| Khách cá nhân tự giảm hạn mức bất kỳ lúc nào | Khách tổ chức |
| Khách tự tăng hạn mức tới mức tối đa ngân hàng cho phép | Tăng vượt mức tối đa (vẫn làm tại quầy) |
| Xác thực khi thay đổi hạn mức | Thay đổi hạn mức thẻ |
| Thông báo cho khách sau khi đổi | Hạn mức theo từng người nhận |

> [!TIP]
> Cột "ngoài phạm vi" quan trọng không kém cột "trong phạm vi". Đưa cho sponsor ký xác nhận cả hai cột để tránh tranh cãi khi nghiệm thu.

## Bước 2: Sơ đồ ngữ cảnh

Sơ đồ ngữ cảnh đặt hệ thống đang thay đổi ở giữa, xung quanh là mọi người dùng và hệ thống có trao đổi với nó.

```mermaid
flowchart LR
  KH([Khách hàng]) <--> APP[Mobile Banking]
  APP <--> GW[API Gateway]
  GW <--> LIM[Dịch vụ quản lý hạn mức]
  GW <--> AUTH[Dịch vụ xác thực<br/>OTP, sinh trắc học]
  LIM <--> CORE[(Core banking)]
  LIM --> NOTI[Dịch vụ thông báo<br/>SMS, push]
  LIM --> FRAUD[Hệ thống chống gian lận]
  LIM --> DWH[(Kho dữ liệu, báo cáo)]
  CSKH([CSKH]) <--> CRM[CRM] <--> LIM
```

Mỗi mũi tên là một chỗ có thể phải sửa, phải kiểm thử, phải hỏi đội phụ trách.

## Bước 3: Phân tích tác động

Phân tích tác động trả lời: **thay đổi này ảnh hưởng tới những gì, mức độ nào**. BABOK đặt việc đánh giá tác động của thay đổi yêu cầu trong task 5.4 *Assess Requirements Changes* [[BABOK]]. Danh mục dưới đây là cách BA hay dùng để không bỏ sót [[—]]:

| Hạng mục | Câu hỏi | Kết quả với ví dụ | Mức |
|---|---|---|---|
| Quy trình | Quy trình nào đổi? | Bỏ bước đổi hạn mức tại quầy cho trường hợp thông thường | Trung bình |
| Sản phẩm, biểu phí | Có đổi sản phẩm, phí? | Không | — |
| Hệ thống | Hệ thống nào phải sửa? | Mobile Banking, dịch vụ hạn mức, CRM (hiển thị lịch sử) | Cao |
| Giao tiếp | API nào mới hoặc đổi? | API đổi hạn mức; sự kiện gửi sang hệ thống chống gian lận | Cao |
| Dữ liệu | Dữ liệu mới, đổi cấu trúc? | Lưu lịch sử thay đổi hạn mức, người đổi, kênh | Trung bình |
| Báo cáo | Báo cáo nội bộ, báo cáo cơ quan quản lý? | Báo cáo số lượt đổi hạn mức; kiểm tra báo cáo gửi NHNN có bị ảnh hưởng | Thấp |
| Kênh khác | Quầy, tổng đài, Internet Banking? | Tổng đài cần xem được lịch sử đổi | Trung bình |
| Con người | Ai cần đào tạo, đổi quyền? | CSKH, giao dịch viên | Thấp |
| Quy định, pháp lý | Quy định nào chi phối? | Quy định về xác thực giao dịch trực tuyến; quy định nội bộ về hạn mức | Cao |
| Rủi ro, bảo mật | Mở ra rủi ro mới nào? | Kẻ gian chiếm tài khoản rồi tăng hạn mức | Cao |
| Đối tác | Đối tác bên ngoài có phải đổi? | Không | — |

Từ bảng này, BA rút ra: (1) danh sách đội cần mời họp; (2) yêu cầu bổ sung không ai nêu từ đầu, ví dụ "tăng hạn mức thì phải xác thực mạnh hơn và có thời gian chờ hiệu lực"; (3) rủi ro cần báo sponsor.

> [!WARNING]
> Đánh giá tác động là **ước lượng ban đầu**, chưa phải thiết kế. Với hạng mục hệ thống, luôn xác nhận lại với người phụ trách hệ thống đó, đừng tự kết luận "không ảnh hưởng".

## Bước 4: Danh sách giao tiếp hệ thống

BABOK mô tả kỹ thuật 10.24 *Interface Analysis* để xác định các điểm trao đổi giữa hệ thống, con người và tổ chức [[BABOK]]. Với mỗi giao tiếp, ghi:

| Mã | Từ → Đến | Nội dung | Kiểu | Khi nào | Mới / Sửa | Đội phụ trách |
|---|---|---|---|---|---|---|
| IF-01 | App → Dịch vụ hạn mức | Yêu cầu đổi hạn mức | API đồng bộ | Khi khách xác nhận | Mới | Digital |
| IF-02 | Dịch vụ hạn mức → Core | Cập nhật hạn mức | API đồng bộ | Sau xác thực thành công | Sửa | Core |
| IF-03 | Dịch vụ hạn mức → Chống gian lận | Sự kiện đổi hạn mức | Bất đồng bộ (sự kiện) | Ngay sau khi đổi | Mới | Rủi ro |
| IF-04 | Dịch vụ hạn mức → Kho dữ liệu | Lịch sử đổi | Theo lô, hằng đêm | 01:00 | Mới | Dữ liệu |

Bảng này là đầu vào cho bài [Làm việc với UI/UX và đội kỹ thuật](#/bai/lt-23).

## Bài tập

- [ ] Viết danh sách trong/ngoài phạm vi cho yêu cầu "Khách tự khóa thẻ tạm thời trên app".
- [ ] Vẽ sơ đồ ngữ cảnh cho yêu cầu đó.
- [ ] Lập bảng tác động đủ 11 hạng mục và bảng giao tiếp hệ thống.
- [ ] Với dự án HIS bạn biết, làm lại bài tập cho yêu cầu "Chuyển giường cho bệnh nhân trên máy tính bảng của điều dưỡng".

## Nguồn tham khảo

- IIBA, *BABOK Guide v3*, kỹ thuật 10.41 (Scope Modelling), 10.24 (Interface Analysis); task 5.4 (Assess Requirements Changes), 6.4 (Define Change Strategy).
