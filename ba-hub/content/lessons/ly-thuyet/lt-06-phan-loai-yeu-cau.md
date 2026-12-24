---
id: lt-06
title: "Phân loại yêu cầu và yêu cầu phi chức năng"
type: ly-thuyet
stage: 1
order: 6
topic: Viết yêu cầu
level: Cơ bản
duration: 50 phút
tools: []
sources: [BABOK, ISO]
tags: [business requirement, functional, non-functional, ISO 25010, transition]
summary: Bốn loại yêu cầu theo BABOK, cách phân biệt yêu cầu chức năng và phi chức năng, và dùng mô hình chất lượng 9 đặc tính của ISO/IEC 25010:2023 làm danh mục kiểm tra.
---

## Mục tiêu bài học

- Phân loại một yêu cầu vào đúng một trong bốn loại của BABOK.
- Phân biệt yêu cầu chức năng và phi chức năng.
- Dùng ISO/IEC 25010:2023 để không bỏ sót yêu cầu phi chức năng.

## Bốn loại yêu cầu theo BABOK

BABOK đưa ra lược đồ phân loại yêu cầu gồm bốn loại [[BABOK]]:

| Loại | Trả lời câu hỏi | Ví dụ (mở tài khoản online) |
|---|---|---|
| **Yêu cầu kinh doanh** (Business) | Tổ chức muốn đạt mục tiêu gì? | Tăng số tài khoản thanh toán mở mới qua kênh số lên 40% trong năm 2027 |
| **Yêu cầu bên liên quan** (Stakeholder) | Từng nhóm người cần gì để đạt mục tiêu đó? | Khách hàng cần mở được tài khoản mà không phải ra quầy |
| **Yêu cầu giải pháp** (Solution) | Giải pháp phải làm được gì, tốt tới mức nào? | Ứng dụng đọc được dữ liệu từ chip trên CCCD qua NFC |
| **Yêu cầu chuyển đổi** (Transition) | Cần gì để chuyển từ hiện tại sang tương lai? | Đào tạo giao dịch viên xử lý hồ sơ eKYC bị từ chối trước ngày chạy chính thức |

Yêu cầu giải pháp lại chia làm hai:

- **Chức năng** (functional): hệ thống **làm gì**. Ví dụ: hệ thống gửi mã OTP tới số điện thoại khách đã khai.
- **Phi chức năng** (non-functional): hệ thống làm việc đó **tốt tới mức nào**, chịu ràng buộc gì. Ví dụ: 95% lượt đối chiếu khuôn mặt trả kết quả trong 3 giây.

> [!NOTE]
> Yêu cầu chuyển đổi chỉ tồn tại tạm thời. Khi chuyển đổi xong (dữ liệu đã chuyển, người dùng đã được đào tạo) thì loại yêu cầu này không còn cần nữa [[BABOK]].

```mermaid
flowchart TB
  B[Yêu cầu kinh doanh] --> S[Yêu cầu bên liên quan]
  S --> F[Yêu cầu chức năng]
  S --> NF[Yêu cầu phi chức năng]
  T[Yêu cầu chuyển đổi]
  F --- SOL((Yêu cầu giải pháp))
  NF --- SOL
```

## Yêu cầu và thiết kế khác nhau thế nào?

BABOK phân biệt: **yêu cầu** là cách thể hiện một nhu cầu; **thiết kế** là cách thể hiện một giải pháp cho nhu cầu đó [[BABOK]]. Cùng một yêu cầu "khách xác thực danh tính từ xa" có thể có nhiều thiết kế: gọi video với nhân viên, hoặc chụp CCCD rồi quay khuôn mặt. Giữ hai thứ này tách bạch giúp BA không khóa chặt giải pháp quá sớm.

## Yêu cầu phi chức năng theo ISO/IEC 25010:2023

BABOK gợi ý dùng các mô hình chất lượng để phân tích yêu cầu phi chức năng (kỹ thuật 10.30) [[BABOK]]. Mô hình được dùng rộng rãi nhất là **ISO/IEC 25010**. Phiên bản 2023 có **9 đặc tính chất lượng sản phẩm** [[ISO]]:

| Đặc tính | Hỏi gì | Ví dụ yêu cầu |
|---|---|---|
| Phù hợp chức năng (Functional suitability) | Chức năng có đủ, đúng, hợp mục đích không? | Số dư hiển thị khớp với core banking tại thời điểm truy vấn |
| Hiệu năng (Performance efficiency) | Nhanh tới đâu, tốn bao nhiêu tài nguyên, chịu tải bao nhiêu? | Chịu được 2.000 phiên mở tài khoản đồng thời |
| Tương thích (Compatibility) | Chạy cùng và trao đổi dữ liệu với hệ thống khác được không? | Trao đổi dữ liệu với dịch vụ eKYC của đối tác qua REST API |
| Khả năng tương tác (Interaction capability) | Người dùng dùng có dễ, có tự hiểu được không? | Người dùng lần đầu tự hoàn tất mở tài khoản không cần gọi tổng đài |
| Tin cậy (Reliability) | Chạy ổn định, chịu lỗi, khôi phục được không? | Hệ thống sẵn sàng 99,9% thời gian mỗi tháng |
| Bảo mật (Security) | Bảo vệ dữ liệu và chống truy cập trái phép ra sao? | Ảnh CCCD được mã hóa khi lưu trữ |
| Dễ bảo trì (Maintainability) | Sửa, kiểm thử, mở rộng có dễ không? | Hạn mức giao dịch cấu hình được mà không cần sửa code |
| Linh hoạt (Flexibility) | Thích nghi môi trường mới, mở rộng quy mô được không? | Chạy được trên Android 10 trở lên và iOS 15 trở lên |
| An toàn (Safety) | Có tránh được trạng thái gây nguy hại cho người, tài sản không? | Hệ thống tự dừng giao dịch khi phát hiện bất thường thay vì tiếp tục chuyển tiền |

> [!SOURCE]
> So với bản 2011, bản 2023 thêm đặc tính **An toàn (Safety)**, đổi tên **Usability** thành **Interaction capability** và **Portability** thành **Flexibility**. Phần mô hình chất lượng khi sử dụng (quality in use) được tách sang ISO/IEC 25019 [[ISO]]. Nhiều tài liệu tiếng Việt vẫn dùng bản 2011 với 8 đặc tính, bạn nên biết cả hai.

## Cách viết yêu cầu phi chức năng cho đo được

Yêu cầu phi chức năng hay bị viết mơ hồ. Hãy luôn kèm **số đo, điều kiện và cách kiểm**:

| Viết mơ hồ | Viết đo được |
|---|---|
| Hệ thống phải nhanh | Màn hình kết quả eKYC hiển thị trong tối đa 3 giây cho 95% lượt, khi có 1.000 người dùng đồng thời |
| Hệ thống phải bảo mật | Phiên đăng nhập tự hết hạn sau 5 phút không thao tác |
| Giao diện thân thiện | 8/10 người dùng thử lần đầu hoàn tất mở tài khoản trong dưới 7 phút mà không cần trợ giúp |

## Bài tập

- [ ] Viết 10 yêu cầu cho dự án quản lý vật tư y tế, rồi xếp từng yêu cầu vào 4 loại (ghi thêm chức năng hay phi chức năng nếu là yêu cầu giải pháp). Đổi chéo với bạn học để chấm.
- [ ] Với mỗi đặc tính của ISO/IEC 25010:2023, viết một yêu cầu phi chức năng đo được cho ứng dụng ngân hàng số.
- [ ] Viết lại 3 yêu cầu mơ hồ bạn từng gặp ở nơi làm việc cho đo được.

## Nguồn tham khảo

- IIBA, *BABOK Guide v3*, mục 2.3 (Requirements Classification Schema), 2.5 (Requirements and Designs), 10.30 (Non-Functional Requirements Analysis).
- ISO/IEC 25010:2023, *Systems and software engineering — SQuaRE — Product quality model*, iso.org/standard/78176.
