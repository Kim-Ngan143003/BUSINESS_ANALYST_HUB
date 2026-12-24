---
id: lt-13
title: Domain ngân hàng bán lẻ nhập môn cho BA
type: ly-thuyet
stage: 1
order: 13
topic: Domain ngân hàng
level: Cơ bản
duration: 60 phút
tools: []
sources: [NHNN, PCI, Basel, —]
tags: [core banking, CASA, eKYC, NAPAS, sinh trắc học, PCI DSS, Basel]
summary: Bức tranh hệ thống của một ngân hàng bán lẻ, các thuật ngữ BA hay gặp, những văn bản của NHNN ảnh hưởng trực tiếp tới yêu cầu (mở tài khoản, xác thực giao dịch) và vai trò của PCI DSS, Basel.
---

## Mục tiêu bài học

- Vẽ được bức tranh các hệ thống chính trong một ngân hàng bán lẻ.
- Hiểu nghĩa các thuật ngữ BA hay gặp khi làm dự án ngân hàng.
- Biết những nhóm quy định nào biến thành yêu cầu bắt buộc trong tài liệu.

## Các hệ thống chính

Tên gọi và cách chia hệ thống khác nhau tùy ngân hàng, bảng dưới là cách chia thông dụng [[—]]:

| Hệ thống | Làm gì | Ví dụ yêu cầu BA hay gặp |
|---|---|---|
| Core banking | Sổ cái, tài khoản, tiền gửi, cho vay, hạch toán | API tạo CIF và tài khoản, tra cứu số dư |
| Kênh số (Internet/Mobile banking) | Giao diện cho khách tự giao dịch | Luồng chuyển tiền, mở tài khoản, cài đặt sinh trắc học |
| Thanh toán (payment hub) | Kết nối chuyển tiền trong và ngoài ngân hàng | Chuyển tiền nhanh 24/7, thanh toán QR |
| Quản lý thẻ (card management) | Phát hành, quản lý, xử lý giao dịch thẻ | Khóa thẻ tạm thời trên app |
| LOS (Loan Origination System) | Khởi tạo, thẩm định, phê duyệt khoản vay | Luồng duyệt hồ sơ vay tiêu dùng |
| CRM | Quản lý quan hệ khách hàng | Hiển thị lịch sử liên hệ của khách |
| AML / Fraud | Phòng chống rửa tiền, gian lận | Cảnh báo giao dịch bất thường |
| Kho dữ liệu, báo cáo | Báo cáo quản trị và báo cáo gửi cơ quan quản lý | Báo cáo số tài khoản mở mới theo kênh |

```mermaid
flowchart LR
  KH([Khách hàng]) --> APP[Mobile / Internet banking]
  APP --> GW[API Gateway]
  GW --> CORE[(Core banking)]
  GW --> PAY[Payment hub] --> NAPAS[[NAPAS / ngân hàng khác]]
  GW --> EKYC[Dịch vụ eKYC]
  CORE --> DWH[(Kho dữ liệu)] --> RPT[Báo cáo]
  PAY --> AML[AML / Fraud]
```

## Thuật ngữ hay gặp

| Thuật ngữ | Nghĩa |
|---|---|
| CIF | Mã khách hàng duy nhất trong ngân hàng. Một CIF có thể có nhiều tài khoản |
| CASA | Tiền gửi không kỳ hạn và tiết kiệm không kỳ hạn (current account, savings account). Nguồn vốn chi phí thấp, chỉ số ngân hàng rất quan tâm |
| Tài khoản thanh toán (TKTT) | Tài khoản để gửi, nhận, chuyển tiền |
| KYC / eKYC | Nhận biết khách hàng; eKYC là nhận biết khách hàng bằng phương tiện điện tử |
| OTP | Mật khẩu dùng một lần |
| Hạn mức | Giới hạn giá trị giao dịch theo lần, theo ngày |
| Hạch toán | Ghi nhận bút toán nợ/có vào sổ sách |
| Cut-off time | Giờ chốt xử lý giao dịch trong ngày |
| Đối soát (reconciliation) | So khớp số liệu giữa hai hệ thống hoặc hai bên |

## Quy định biến thành yêu cầu

Trong dự án ngân hàng, rất nhiều yêu cầu bắt buộc đến từ quy định. BA phải biết **nhóm quy định nào** có liên quan để mời Pháp chế tham gia đúng lúc.

### Văn bản của Ngân hàng Nhà nước [[NHNN]]

| Văn bản | Nội dung chính liên quan tới BA |
|---|---|
| Nghị định 52/2024/NĐ-CP (Chính phủ) | Thanh toán không dùng tiền mặt; khung pháp lý cho tài khoản thanh toán, dịch vụ thanh toán |
| Thông tư 17/2024/TT-NHNN, hiệu lực 01/7/2024, đã được sửa đổi bởi Thông tư 25/2025/TT-NHNN | Mở và sử dụng tài khoản thanh toán: hồ sơ, cách xác minh thông tin khách hàng (kể cả mở bằng phương tiện điện tử), đối chiếu sinh trắc học với giấy tờ tùy thân trước khi cho giao dịch điện tử |
| Quyết định 2345/QĐ-NHNN ngày 18/12/2023, hiệu lực 01/7/2024 | Giải pháp an toàn, bảo mật trong thanh toán trực tuyến và thẻ; xác thực sinh trắc học cho giao dịch chuyển tiền từ 10 triệu đồng/lần hoặc tổng trên 20 triệu đồng/ngày |

> [!WARNING]
> Văn bản pháp luật ngân hàng thay đổi rất nhanh. Bảng trên chỉ để bạn biết **tên các nhóm quy định**. Trước khi đưa vào BRD, luôn tra bản đang có hiệu lực trên sbv.gov.vn hoặc vbpl.vn, đọc đúng điều khoản và nhờ Pháp chế xác nhận.

### PCI DSS [[PCI]]

PCI DSS là bộ tiêu chuẩn bảo mật dữ liệu thẻ thanh toán do Hội đồng Tiêu chuẩn Bảo mật Ngành thẻ (PCI SSC) ban hành. Phiên bản hiện hành là 4.0.1. Với BA, PCI DSS biến thành các yêu cầu như: không hiển thị đầy đủ số thẻ trên màn hình, không lưu mã CVV sau khi giao dịch được cấp phép, phân quyền truy cập dữ liệu thẻ theo nhu cầu công việc.

### Basel [[Basel]]

Basel là bộ khung về vốn và quản lý rủi ro do Ủy ban Basel về Giám sát Ngân hàng ban hành (Basel II, Basel III). BA ít khi làm trực tiếp, nhưng nếu tham gia dự án báo cáo rủi ro, tính hệ số an toàn vốn hoặc kho dữ liệu rủi ro thì sẽ gặp các khái niệm như tài sản có rủi ro (RWA), rủi ro tín dụng, rủi ro thị trường, rủi ro hoạt động.

## BA ngân hàng cần hỏi gì thêm?

Khi nhận một yêu cầu trong ngân hàng, ngoài câu hỏi nghiệp vụ thông thường, hãy hỏi thêm:

1. Có quy định nào chi phối không? Pháp chế đã xem chưa?
2. Có ảnh hưởng tới hạch toán không? Kế toán đã xem chưa?
3. Có giới hạn, hạn mức nào không? Ai được phép thay đổi?
4. Dữ liệu này có nhạy cảm không (CCCD, sinh trắc học, số thẻ)? Lưu ở đâu, bao lâu, ai được xem?
5. Có cần đối soát với hệ thống khác hay đối tác không? Khi lệch thì xử lý thế nào?
6. Có ảnh hưởng tới báo cáo gửi NHNN không?

## Bài tập

- [ ] Vẽ lại sơ đồ hệ thống ở trên cho ngân hàng bạn từng làm, bổ sung những hệ thống còn thiếu.
- [ ] Tra Thông tư 17/2024/TT-NHNN và văn bản sửa đổi trên vbpl.vn. Ghi ra 5 điều khoản sẽ biến thành yêu cầu cho dự án mở tài khoản online.
- [ ] Viết 3 yêu cầu phi chức năng về bảo mật cho màn hình hiển thị thông tin thẻ.

## Nguồn tham khảo

- Thông tư 17/2024/TT-NHNN ngày 28/6/2024 quy định việc mở và sử dụng tài khoản thanh toán tại tổ chức cung ứng dịch vụ thanh toán; Thông tư 25/2025/TT-NHNN sửa đổi, bổ sung.
- Quyết định 2345/QĐ-NHNN ngày 18/12/2023 về triển khai các giải pháp an toàn, bảo mật trong thanh toán trực tuyến và thanh toán thẻ ngân hàng.
- Nghị định 52/2024/NĐ-CP ngày 15/5/2024 quy định về thanh toán không dùng tiền mặt.
- PCI Security Standards Council, *PCI DSS v4.0.1*, pcisecuritystandards.org.
- Basel Committee on Banking Supervision, bis.org/bcbs.
