---
id: th-08
title: "Dự án tổng hợp: bộ tài liệu BA cho tính năng mở tài khoản eKYC"
type: thuc-hanh
stage: 1
order: 8
topic: Dự án portfolio
level: Cơ bản
duration: 15–20 giờ
tools: [Draw.io, Jira, Confluence, Figma, SQL, Power BI]
sources: [BABOK, ISO, OMG, Scrum, NHNN]
tags: [portfolio, dự án, eKYC, BRD, SRS, BPMN, user story]
summary: Ghép mọi bài Giai đoạn 1 thành một bộ tài liệu hoàn chỉnh cho tính năng mở tài khoản eKYC, theo 8 bước có tiêu chí chấm, để đưa vào CV và mang đi phỏng vấn.
---

## Bạn sẽ làm gì?

Đóng vai BA của một ngân hàng giả định tên **Ngân hàng XYZ** (hư cấu). Ngân hàng muốn cho khách cá nhân mở tài khoản thanh toán ngay trên app. Bạn tạo ra toàn bộ sản phẩm phân tích, từ khảo sát đến báo cáo đo hiệu quả.

> [!WARNING]
> Dùng **tên ngân hàng hư cấu** và **dữ liệu giả**. Không đưa tên, logo, tài liệu nội bộ hay dữ liệu khách hàng thật của nơi bạn từng làm vào portfolio.

## Đề bài

- Hiện trạng: khách phải ra quầy, mất khoảng 30 phút; số tài khoản mới tăng chậm.
- Mong muốn: mở tài khoản trên app trong dưới 7 phút, tuân thủ quy định hiện hành của NHNN về mở tài khoản thanh toán và xác thực sinh trắc học [[NHNN]].
- Phạm vi: khách cá nhân là công dân Việt Nam, đủ 18 tuổi, có CCCD gắn chip.

## 8 bước và sản phẩm nộp

| Bước | Việc làm | Sản phẩm | Ôn lại bài |
|---|---|---|---|
| 1 | Lập danh sách bên liên quan, ma trận, RACI | Bảng Excel hoặc trang Confluence | [Bên liên quan](#/bai/lt-04) |
| 2 | Lập kế hoạch và "phỏng vấn" (nhờ bạn bè đóng vai giao dịch viên và khách hàng) | Kế hoạch phỏng vấn, 2 biên bản | [Elicitation](#/bai/lt-05) |
| 3 | Vẽ quy trình AS-IS và TO-BE | 2 sơ đồ BPMN (PNG + file .drawio) | [BPMN trên draw.io](#/bai/th-01) |
| 4 | Viết BRD | BRD 6–10 trang | [Cấu trúc BRD](#/bai/lt-08) |
| 5 | Vẽ sơ đồ use case, đặc tả 2 use case chính | Sơ đồ + 2 bản đặc tả | [Use case](#/bai/lt-11) |
| 6 | Viết SRS (hoặc bộ trang yêu cầu trên Confluence) gồm chức năng, phi chức năng, ma trận truy vết | SRS 10–15 trang | [Cấu trúc SRS](#/bai/lt-09) |
| 7 | Tạo backlog trên Jira, wireframe 6–8 màn hình | Ảnh chụp backlog, link Figma | [Jira](#/bai/th-03), [Wireframe](#/bai/th-05) |
| 8 | Định nghĩa KPI đo hiệu quả sau khi chạy, dựng báo cáo mẫu | File Power BI hoặc PDF + yêu cầu báo cáo | [Power BI](#/bai/th-07) |

## Tiêu chí tự chấm

| Tiêu chí | Đạt khi |
|---|---|
| Nhất quán | Cùng một mã yêu cầu (BR-, FR-, NFR-, BRU-) xuất hiện khớp nhau ở BRD, SRS, Jira, ma trận truy vết |
| Đúng chuẩn ký hiệu | BPMN không có lỗi trong danh sách tự kiểm; use case đúng chiều «include» / «extend» [[OMG]] |
| Yêu cầu chất lượng | 10 yêu cầu ngẫu nhiên qua được 9 đặc tính của ISO/IEC/IEEE 29148 [[ISO]] |
| Phân loại đúng | Mọi yêu cầu được xếp đúng 4 loại của BABOK [[BABOK]] |
| Có luồng lỗi | Mỗi use case và mỗi story có ít nhất 2 tình huống lỗi |
| Có nguồn | Mọi yêu cầu tuân thủ ghi rõ văn bản, điều khoản (đã tra bản hiện hành) |
| Đo được | Mục tiêu kinh doanh và yêu cầu phi chức năng đều có số đo |
| Agile hợp lý | Story đạt INVEST; sprint có Sprint Goal rõ ràng [[Scrum]] |

## Cách trình bày trong portfolio

1. Một trang tóm tắt: bối cảnh, vai trò của bạn, công cụ đã dùng, 3 kết quả nổi bật.
2. Các sản phẩm xếp theo thứ tự 8 bước, mỗi sản phẩm có 2–3 dòng giải thích bạn đã quyết định gì và vì sao.
3. Một trang "bài học rút ra": điều bạn sẽ làm khác nếu làm lại.
4. Xuất toàn bộ thành một file PDF; để file gốc (drawio, pbix, link Figma) trong một thư mục Google Drive hoặc GitHub.

> [!TIP]
> Khi phỏng vấn, nhà tuyển dụng thường hỏi sâu vào **một quyết định** của bạn, ví dụ "Vì sao bạn chọn cho khách thử lại 3 lần?". Ghi lý do cho từng quyết định quan trọng ngay khi làm để không phải nhớ lại.

## Lịch gợi ý (10 giờ/ngày)

| Ngày | Bước |
|---|---|
| 1 | Bước 1, 2 |
| 2 | Bước 3, bắt đầu Bước 4 |
| 3 | Hoàn thành Bước 4, Bước 5 |
| 4 | Bước 6 |
| 5 | Bước 7, 8, ghép PDF |

## Checklist nộp

- [ ] Bảng bên liên quan + RACI
- [ ] Kế hoạch phỏng vấn + 2 biên bản
- [ ] BPMN AS-IS và TO-BE
- [ ] BRD
- [ ] Sơ đồ use case + 2 đặc tả
- [ ] SRS + ma trận truy vết
- [ ] Ảnh backlog Jira + link wireframe
- [ ] Yêu cầu báo cáo + báo cáo mẫu
- [ ] File PDF portfolio hoàn chỉnh

## Nguồn tham khảo

- Toàn bộ nguồn của các bài Giai đoạn 1 (xem trang Nguồn chuẩn).
