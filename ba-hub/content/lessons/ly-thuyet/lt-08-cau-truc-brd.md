---
id: lt-08
title: "Cấu trúc tài liệu BRD (Business Requirements)"
type: ly-thuyet
stage: 1
order: 8
topic: Cấu trúc tài liệu
level: Cơ bản
duration: 50 phút
tools: [Word, Confluence]
sources: [ISO, BABOK, —]
tags: [BRD, BRS, tài liệu yêu cầu kinh doanh, mẫu tài liệu]
summary: BRD dùng để làm gì, dàn ý BRS gợi ý trong ISO/IEC/IEEE 29148 và cách chuyển nó thành một mẫu BRD thực tế cho dự án ngân hàng, kèm nội dung cần viết cho từng mục.
---

## Mục tiêu bài học

- Biết BRD trả lời những câu hỏi gì và ai đọc nó.
- Nắm dàn ý BRS (Business Requirements Specification) trong ISO/IEC/IEEE 29148.
- Tự dựng được một mẫu BRD và biết viết gì vào từng mục.

## BRD là gì?

**BRD** (Business Requirements Document) là tên gọi thông dụng trong ngành [[—]] cho tài liệu mô tả **vì sao** tổ chức cần một thay đổi và thay đổi đó phải đạt **điều gì** ở góc độ kinh doanh. BRD chưa đi vào chi tiết màn hình hay kỹ thuật.

Tiêu chuẩn ISO/IEC/IEEE 29148 gọi tài liệu tương đương là **BRS** (Business Requirements Specification) và đưa ra một dàn ý gợi ý [[ISO]]. Trong BABOK, nội dung của BRD tương ứng phần lớn với **yêu cầu kinh doanh** và một phần **yêu cầu bên liên quan** [[BABOK]].

| | BRD | SRS (bài sau) |
|---|---|---|
| Câu hỏi chính | Vì sao làm? Đạt được gì? | Hệ thống phải làm gì, tốt tới đâu? |
| Người đọc chính | Lãnh đạo, sponsor, nghiệp vụ | Đội phát triển, kiểm thử, kiến trúc |
| Mức chi tiết | Mục tiêu, phạm vi, quy trình, quy tắc nghiệp vụ | Chức năng, giao diện, dữ liệu, phi chức năng |
| Khi nào viết | Đầu dự án | Sau khi BRD được duyệt |

## Dàn ý BRS theo ISO/IEC/IEEE 29148

Diễn giải lại các mục lớn trong dàn ý gợi ý của tiêu chuẩn [[ISO]]:

1. **Giới thiệu**: mục đích kinh doanh, phạm vi kinh doanh, tổng quan về hoạt động kinh doanh, định nghĩa thuật ngữ, các bên liên quan chính.
2. **Tài liệu tham chiếu**.
3. **Yêu cầu quản trị kinh doanh**: môi trường kinh doanh, sứ mệnh, mục tiêu, mô hình kinh doanh, môi trường thông tin.
4. **Yêu cầu vận hành kinh doanh**: quy trình nghiệp vụ, chính sách và quy tắc vận hành, ràng buộc vận hành, các chế độ vận hành, chất lượng vận hành, cơ cấu tổ chức.
5. **Khái niệm vận hành sơ bộ của hệ thống đề xuất**: hệ thống mới sẽ được dùng thế nào, các kịch bản vận hành.
6. **Các khái niệm vòng đời khác**: mua sắm, triển khai, hỗ trợ, ngừng sử dụng.
7. **Ràng buộc của dự án**.
8. **Phụ lục**: từ viết tắt.

> [!NOTE]
> Tiêu chuẩn chỉ đưa ra dàn ý **gợi ý**. Mỗi tổ chức được phép điều chỉnh cho hợp, miễn đủ thông tin cần thiết [[ISO]].

## Mẫu BRD thực tế

Dưới đây là mẫu BRD dựng từ dàn ý trên, đã điều chỉnh theo cách các dự án ngân hàng ở Việt Nam thường làm. Cột bên phải ghi mục tương ứng trong BRS để bạn đối chiếu.

| # | Mục trong BRD | Viết gì | Tương ứng BRS |
|---|---|---|---|
| 0 | Thông tin tài liệu | Tên dự án, phiên bản, ngày, người soạn, người duyệt, lịch sử thay đổi | — |
| 1 | Giới thiệu | Mục đích tài liệu, đối tượng đọc, quy ước (phải/nên), thuật ngữ | 1 |
| 2 | Bối cảnh và vấn đề | Hiện trạng, vấn đề hoặc cơ hội, số liệu chứng minh | 1.3, 3.1 |
| 3 | Mục tiêu kinh doanh | Mục tiêu đo được (SMART), chỉ số đo, thời hạn | 3.2 |
| 4 | Phạm vi | Trong phạm vi, ngoài phạm vi, giả định, phụ thuộc | 1.2, 7 |
| 5 | Bên liên quan | Danh sách, vai trò, RACI | 1.5 |
| 6 | Quy trình hiện tại (AS-IS) | Sơ đồ BPMN, mô tả bước, điểm nghẽn | 4.1 |
| 7 | Quy trình mong muốn (TO-BE) | Sơ đồ BPMN, thay đổi so với AS-IS | 4.1, 5 |
| 8 | Yêu cầu kinh doanh | Danh sách có mã (BR-01…), ưu tiên, người đề xuất | 3, 4 |
| 9 | Quy tắc nghiệp vụ | Quy tắc có mã (BRU-01…), nguồn quy định | 4.2 |
| 10 | Yêu cầu tuân thủ, ràng buộc | Văn bản pháp luật, chính sách nội bộ phải tuân thủ | 4.3, 7 |
| 11 | Yêu cầu chuyển đổi | Đào tạo, chuyển dữ liệu, truyền thông, chạy song song | 6 |
| 12 | Rủi ro | Rủi ro, mức độ, cách giảm thiểu | — |
| 13 | Phê duyệt | Chữ ký các bên | — |
| PL | Phụ lục | Biên bản khảo sát, số liệu, mẫu biểu | 8 |

## Viết mẫu một vài mục

### Mục tiêu kinh doanh

| Mã | Mục tiêu | Chỉ số đo | Hiện tại | Mục tiêu | Thời hạn |
|---|---|---|---|---|---|
| BO-01 | Tăng tài khoản mở mới qua kênh số | Số tài khoản mở qua app / tháng | 3.000 | 10.000 | 12/2027 |
| BO-02 | Giảm thời gian mở tài khoản | Thời gian trung bình / hồ sơ | 30 phút | 7 phút | 06/2027 |

### Phạm vi

- **Trong phạm vi**: mở tài khoản thanh toán VND cho khách cá nhân là công dân Việt Nam đủ 18 tuổi, có CCCD gắn chip, trên ứng dụng di động.
- **Ngoài phạm vi**: khách hàng tổ chức, khách nước ngoài, tài khoản ngoại tệ, mở thẻ tín dụng.
- **Giả định**: dịch vụ đối chiếu sinh trắc học của đối tác đáp ứng được 2.000 phiên đồng thời.
- **Phụ thuộc**: hoàn thành nâng cấp API của core banking trước 03/2027.

### Quy tắc nghiệp vụ

| Mã | Quy tắc | Nguồn |
|---|---|---|
| BRU-01 | Mỗi khách chỉ mở tối đa 1 tài khoản thanh toán qua eKYC trong một ngày | Chính sách quản lý rủi ro nội bộ |
| BRU-02 | Chỉ cho phép giao dịch điện tử khi thông tin sinh trắc học đã đối chiếu khớp với giấy tờ tùy thân | Quy định hiện hành của NHNN về mở và sử dụng tài khoản thanh toán (đối chiếu văn bản đang có hiệu lực) |

> [!WARNING]
> Mục tuân thủ phải ghi **số hiệu văn bản và điều khoản cụ thể**, và phải được Pháp chế xác nhận. Văn bản pháp luật ngân hàng thay đổi thường xuyên; luôn tra bản đang có hiệu lực trên sbv.gov.vn hoặc vbpl.vn trước khi đưa vào BRD.

## Lỗi hay gặp khi viết BRD

- Viết luôn chi tiết màn hình, trường dữ liệu vào BRD (đó là việc của SRS).
- Mục tiêu không đo được ("nâng cao trải nghiệm khách hàng").
- Không có mục "ngoài phạm vi", dẫn tới tranh cãi về sau.
- Không có lịch sử phiên bản, không biết bản nào đã được duyệt.

## Bài tập

- [ ] Dựng mẫu BRD theo bảng trên trong Word hoặc Confluence.
- [ ] Viết mục 2, 3, 4 của BRD cho dự án "Quản lý giường bệnh nội trú".
- [ ] Đổi chéo với bạn học, chấm phần mục tiêu theo tiêu chí SMART.

## Nguồn tham khảo

- ISO/IEC/IEEE 29148:2018, mục 8.2 (Business requirements specification) và 9.3 (nội dung BRS).
- IIBA, *BABOK Guide v3*, mục 2.3 (Requirements Classification Schema), 6.2 (Define Future State).
