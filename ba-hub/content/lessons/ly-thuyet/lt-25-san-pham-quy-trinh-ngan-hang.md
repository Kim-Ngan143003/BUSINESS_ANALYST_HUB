---
id: lt-25
title: "Sản phẩm, dịch vụ và quy trình nghiệp vụ ngân hàng bán lẻ cho BA"
type: ly-thuyet
stage: 2
order: 9
topic: Domain ngân hàng
level: Trung cấp
duration: 80 phút
tools: []
sources: [NHNN, PCI, BABOK, —]
tags: [tiền gửi, tiết kiệm, cho vay, quy trình tín dụng, thẻ, cấp phép, bù trừ, quyết toán, tra soát, thanh toán]
summary: Bốn nhóm sản phẩm chính của ngân hàng bán lẻ (tiền gửi, cho vay, thẻ, thanh toán), vòng đời và quy trình nghiệp vụ của từng nhóm, các bên tham gia, những văn bản pháp luật chính chi phối, và những yêu cầu BA thường gặp với mỗi nhóm.
---

## Mục tiêu bài học

- Hiểu bốn nhóm sản phẩm chính của ngân hàng bán lẻ và vòng đời của từng nhóm.
- Mô tả được quy trình tín dụng và luồng giao dịch thẻ.
- Biết những văn bản pháp luật chính chi phối từng nhóm.
- Biết khi nhận một yêu cầu về sản phẩm nào thì cần hỏi gì.

Bài này đi tiếp từ bài [Domain ngân hàng bán lẻ nhập môn](#/bai/lt-13). JD yêu cầu "am hiểu hoạt động ngân hàng, sản phẩm dịch vụ và quy trình nghiệp vụ". BABOK xếp hiểu biết về ngành và sản phẩm vào nhóm năng lực **hiểu biết kinh doanh** (mục 9.3) [[BABOK]].

> [!WARNING]
> Mỗi ngân hàng có cách đặt tên sản phẩm, quy trình và thẩm quyền riêng. Bài này mô tả **khung chung** để bạn đặt câu hỏi đúng. Chi tiết luôn lấy từ quy định nội bộ của ngân hàng và văn bản pháp luật đang có hiệu lực.

## Khung pháp lý chung

| Văn bản | Phạm vi |
|---|---|
| Luật Các tổ chức tín dụng số 32/2024/QH15, hiệu lực từ 01/7/2024 (đã được sửa đổi, bổ sung) | Khung chung cho hoạt động của tổ chức tín dụng [[NHNN]] |
| Nghị định 52/2024/NĐ-CP | Thanh toán không dùng tiền mặt |
| Thông tư 39/2016/TT-NHNN (đã sửa đổi, bổ sung nhiều lần) | Hoạt động cho vay của tổ chức tín dụng đối với khách hàng |
| Thông tư 18/2024/TT-NHNN, hiệu lực từ 01/7/2024, sửa đổi bởi Thông tư 45/2025/TT-NHNN (hiệu lực từ 05/01/2026) | Hoạt động thẻ ngân hàng |
| Thông tư 17/2024/TT-NHNN (sửa đổi bởi Thông tư 25/2025/TT-NHNN) | Mở và sử dụng tài khoản thanh toán |

Văn bản được sửa đổi thường xuyên; khi viết tài liệu, tra **văn bản hợp nhất mới nhất** trên vbpl.vn hoặc sbv.gov.vn.

## 1. Tiền gửi

| Sản phẩm | Đặc điểm | Ví dụ yêu cầu BA |
|---|---|---|
| Tiền gửi thanh toán (không kỳ hạn) | Dùng để giao dịch hằng ngày; lãi thấp | Mở, đóng, phong tỏa tài khoản; sao kê |
| Tiền gửi có kỳ hạn, tiết kiệm có kỳ hạn | Gửi một khoảng thời gian, lãi cao hơn; tất toán trước hạn thì lãi theo thỏa thuận và quy định | Gửi tiết kiệm online; tái tục tự động; tất toán trước hạn |
| Tiết kiệm tích lũy | Gửi góp định kỳ | Trích tự động hằng tháng từ tài khoản thanh toán |

**Vòng đời một khoản tiền gửi có kỳ hạn**

```mermaid
flowchart LR
  A[Mở sổ / hợp đồng<br/>tiền gửi] --> B[Tính lãi<br/>trong kỳ]
  B --> C{Đến hạn?}
  C -- Khách yêu cầu<br/>trước hạn --> D[Tất toán trước hạn<br/>lãi theo thỏa thuận]
  C -- Đến hạn --> E{Khách chọn?}
  E -- Tái tục --> B
  E -- Tất toán --> F[Trả gốc và lãi<br/>về tài khoản]
```

**BA cần hỏi**: lãi tính theo ngày thực tế hay theo tháng? Lãi suất áp dụng khi tái tục lấy theo biểu tại ngày nào? Ngày đến hạn rơi vào ngày nghỉ thì xử lý thế nào? Ai được tất toán (chủ tài khoản, người được ủy quyền)?

## 2. Cho vay

### Phân loại

Thông tư 39/2016/TT-NHNN chia cho vay theo thời hạn thành ngắn hạn, trung hạn và dài hạn [[NHNN]]. Với khách cá nhân, các sản phẩm thường gặp: vay tiêu dùng tín chấp, vay có tài sản bảo đảm (mua nhà, mua xe), thấu chi tài khoản, cho vay qua thẻ tín dụng.

### Quy trình tín dụng

Quy trình chi tiết khác nhau giữa các ngân hàng, nhưng khung chung thường gồm các bước sau [[—]]. Theo quy định, tổ chức tín dụng phải thẩm định khả năng trả nợ của khách trước khi quyết định cho vay [[NHNN]].

```mermaid
flowchart LR
  A[Tiếp nhận nhu cầu,<br/>hướng dẫn hồ sơ] --> B[Thẩm định<br/>khách hàng, phương án,<br/>khả năng trả nợ, TSBĐ]
  B --> C[Phê duyệt<br/>theo thẩm quyền]
  C --> D[Ký hợp đồng tín dụng,<br/>hợp đồng bảo đảm]
  D --> E[Giải ngân]
  E --> F[Kiểm tra, giám sát<br/>sau cho vay]
  F --> G[Thu nợ gốc, lãi<br/>theo lịch]
  G --> H[Tất toán,<br/>giải chấp TSBĐ]
  G -. quá hạn .-> X[Nhắc nợ, cơ cấu,<br/>xử lý nợ]
```

| Bước | Hệ thống thường dùng | Yêu cầu BA hay gặp |
|---|---|---|
| Tiếp nhận | App, website, LOS | Đăng ký vay online, tải giấy tờ, chấm điểm sơ bộ |
| Thẩm định | LOS, hệ thống chấm điểm, tra cứu thông tin tín dụng | Tự động lấy dữ liệu, tính DTI, cảnh báo |
| Phê duyệt | LOS | Luồng duyệt theo thẩm quyền (bảng quyết định, bài [Quy tắc nghiệp vụ](#/bai/lt-19)) |
| Hợp đồng | Hệ thống quản lý hợp đồng, ký số | Sinh hợp đồng tự động, ký điện tử |
| Giải ngân | Core banking | Giải ngân vào tài khoản, giải ngân nhiều lần |
| Thu nợ | Core banking | Trích nợ tự động, trả trước hạn, phí trả trước hạn |
| Quá hạn | Hệ thống thu hồi nợ | Nhắc nợ qua SMS, phân loại nợ |

**Phân loại nợ**: ngân hàng phân loại các khoản nợ thành 5 nhóm theo mức độ rủi ro, từ nợ đủ tiêu chuẩn tới nợ có khả năng mất vốn, theo quy định của NHNN [[NHNN]]. Với BA, điều này ảnh hưởng tới báo cáo, trích lập dự phòng và dữ liệu gửi thông tin tín dụng.

**BA cần hỏi**: lãi tính trên dư nợ gốc ban đầu hay dư nợ giảm dần? Lịch trả nợ đều gốc hay đều tổng tiền? Trả trước hạn tính phí thế nào? Thẩm quyền phê duyệt theo những tiêu chí gì?

## 3. Thẻ

Theo Thông tư 18/2024/TT-NHNN, thẻ ngân hàng gồm thẻ ghi nợ, thẻ tín dụng và thẻ trả trước [[NHNN]].

| Loại | Tiền dùng để chi tiêu | Ghi chú |
|---|---|---|
| Thẻ ghi nợ | Tiền trong tài khoản thanh toán của chủ thẻ | Gắn với tài khoản |
| Thẻ tín dụng | Hạn mức tín dụng ngân hàng cấp, trả sau | Có kỳ sao kê, hạn thanh toán, lãi nếu trả không đủ |
| Thẻ trả trước | Số tiền nạp trước vào thẻ | Định danh hoặc không định danh |

### Các bên và luồng giao dịch thẻ

Các bên chính [[—]]: **chủ thẻ**; **tổ chức phát hành thẻ** (ngân hàng của chủ thẻ); **đơn vị chấp nhận thẻ** (cửa hàng); **tổ chức thanh toán thẻ** (ngân hàng của cửa hàng); **tổ chức chuyển mạch thẻ** hoặc **tổ chức thẻ quốc tế** kết nối các bên.

```mermaid
sequenceDiagram
  actor CT as Chủ thẻ
  participant DV as Đơn vị chấp nhận thẻ
  participant TT as NH thanh toán thẻ
  participant CM as Tổ chức chuyển mạch / thẻ quốc tế
  participant PH as NH phát hành thẻ
  CT->>DV: Quẹt / chạm thẻ
  DV->>TT: Yêu cầu cấp phép
  TT->>CM: Chuyển tiếp
  CM->>PH: Yêu cầu cấp phép
  PH-->>CM: Chấp thuận, tạm giữ tiền
  CM-->>TT: Chấp thuận
  TT-->>DV: Chấp thuận
  Note over DV,PH: Cuối ngày: bù trừ (clearing)
  Note over TT,PH: Sau đó: quyết toán (settlement), chuyển tiền thật giữa các ngân hàng
```

Ba giai đoạn BA cần phân biệt:

1. **Cấp phép (authorization)**: ngân hàng phát hành kiểm tra và tạm giữ tiền ngay lúc giao dịch.
2. **Bù trừ (clearing)**: các bên gửi dữ liệu giao dịch để đối chiếu.
3. **Quyết toán (settlement)**: tiền thật được chuyển giữa các ngân hàng.

Ngoài ra còn **tra soát, khiếu nại** khi khách phản ánh giao dịch sai (bài [Phân tích hiện trạng](#/bai/lt-17) dùng tình huống này). Dữ liệu thẻ phải tuân thủ PCI DSS (che số thẻ, không lưu mã bảo mật sau cấp phép…) [[PCI]].

**BA cần hỏi**: giao dịch đã cấp phép nhưng chưa quyết toán hiển thị cho khách thế nào? Hạn mức thẻ tín dụng giảm lúc cấp phép hay lúc quyết toán? Tra soát có thời hạn xử lý bao lâu theo quy định và theo cam kết với khách?

## 4. Thanh toán và dịch vụ số

| Dịch vụ | Mô tả | Yêu cầu BA hay gặp |
|---|---|---|
| Chuyển tiền nội bộ | Giữa hai tài khoản cùng ngân hàng | Hạn mức, xác thực, danh bạ |
| Chuyển tiền liên ngân hàng nhanh | Qua hệ thống chuyển mạch liên ngân hàng, nhận ngay | Truy vấn tên, xử lý hết thời gian chờ, đối soát |
| Thanh toán bằng mã QR | Quét mã để lấy thông tin người nhận | Đọc mã theo chuẩn chung, mã có sẵn số tiền |
| Thanh toán hóa đơn | Điện, nước, viễn thông, học phí | Kết nối nhà cung cấp, truy vấn nợ cước |
| Thu hộ, chi hộ | Cho doanh nghiệp | Tệp lô, đối soát, báo cáo |

## Hiểu một sản phẩm mới trong 5 câu hỏi

Khi được giao một sản phẩm chưa biết, hỏi đủ 5 câu sau trước khi phân tích yêu cầu [[—]]:

| # | Câu hỏi | Ví dụ với vay tiêu dùng online |
|---|---|---|
| 1 | Khách là ai, điều kiện gì? | Cá nhân 20–60 tuổi, có thu nhập chứng minh được |
| 2 | Giá là gì (lãi, phí)? | Lãi theo dư nợ giảm dần; phí trả trước hạn |
| 3 | Vòng đời gồm những giai đoạn nào? | Đăng ký → thẩm định → giải ngân → trả nợ → tất toán |
| 4 | Hệ thống nào tham gia? | App, LOS, chấm điểm, core banking, thu hồi nợ |
| 5 | Rủi ro và quy định nào chi phối? | Quy định về cho vay; phòng chống rửa tiền; bảo vệ dữ liệu cá nhân |

## Bài tập

- [ ] Vẽ vòng đời của **thẻ tín dụng**: phát hành → kích hoạt → chi tiêu → sao kê → thanh toán → gia hạn hoặc đóng thẻ. Ghi hệ thống tham gia ở mỗi giai đoạn.
- [ ] Trả lời đủ 5 câu hỏi cho sản phẩm **tiết kiệm online** của một ngân hàng bạn biết (dùng thông tin công khai trên website).
- [ ] Tra Thông tư 18/2024/TT-NHNN (văn bản hợp nhất mới nhất), ghi 5 điều khoản sẽ thành yêu cầu khi làm tính năng **mở thẻ ghi nợ online**.

## Nguồn tham khảo

- Luật Các tổ chức tín dụng số 32/2024/QH15 ngày 18/01/2024.
- Nghị định 52/2024/NĐ-CP ngày 15/5/2024 về thanh toán không dùng tiền mặt.
- Thông tư 39/2016/TT-NHNN ngày 30/12/2016 quy định về hoạt động cho vay (và các văn bản sửa đổi, văn bản hợp nhất).
- Thông tư 18/2024/TT-NHNN ngày 28/6/2024 quy định về hoạt động thẻ ngân hàng; Thông tư 45/2025/TT-NHNN ngày 19/11/2025 sửa đổi, bổ sung.
- Thông tư 17/2024/TT-NHNN về mở và sử dụng tài khoản thanh toán; Thông tư 25/2025/TT-NHNN sửa đổi, bổ sung.
- PCI Security Standards Council, *PCI DSS v4.0.1*.
- IIBA, *BABOK Guide v3*, mục 9.3 (Business Knowledge).
