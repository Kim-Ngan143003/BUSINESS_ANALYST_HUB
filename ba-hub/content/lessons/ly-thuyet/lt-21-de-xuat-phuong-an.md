---
id: lt-21
title: "Tư vấn và đề xuất giải pháp: phương án, đánh giá, business case"
type: ly-thuyet
stage: 2
order: 5
topic: Đề xuất giải pháp
level: Trung cấp
duration: 70 phút
tools: [Excel, Word]
sources: [BABOK, —]
tags: [design options, phương án giải pháp, decision analysis, ma trận trọng số, business case, ROI, hoàn vốn, đề xuất]
summary: Cách đưa ra nhiều phương án giải pháp, đánh giá khả năng đáp ứng của hệ thống hiện hữu, so sánh bằng ma trận tiêu chí có trọng số, tính các chỉ số tài chính cơ bản, và viết một đề xuất hoặc business case thuyết phục.
---

## Mục tiêu bài học

- Đưa ra ít nhất ba phương án cho một nhu cầu, gồm cả phương án tận dụng hệ thống hiện có.
- Đánh giá phương án bằng tiêu chí có trọng số thay vì cảm tính.
- Tính được chi phí, lợi ích, thời gian hoàn vốn ở mức cơ bản.
- Trình bày đề xuất theo cấu trúc business case.

## BA tư vấn giải pháp nghĩa là gì?

JD yêu cầu BA "tư vấn, đề xuất giải pháp nghiệp vụ, quy trình và hệ thống", và "đánh giá khả năng đáp ứng của quy trình và hệ thống hiện hữu". Trong BABOK, việc này nằm ở task 7.5 *Define Design Options* và 7.6 *Analyze Potential Value and Recommend Solution* [[BABOK]].

> [!NOTE]
> BA **đề xuất**, người có thẩm quyền **quyết định**. Đề xuất tốt cho người quyết định đủ thông tin để chọn, kể cả khi họ không chọn phương án BA thích nhất.

## Bước 1: Đưa ra nhiều phương án

BABOK gợi ý giải pháp có thể đến từ việc tạo mới, mua sẵn, hoặc kết hợp, và một giải pháp không nhất thiết là phần mềm: có thể là thay đổi quy trình, con người, chính sách [[BABOK]]. Luôn có ít nhất các loại phương án sau:

| Loại phương án | Ví dụ cho nhu cầu "giảm thời gian tra soát thẻ" |
|---|---|
| Không làm gì (giữ nguyên) | Chấp nhận 15 ngày. Dùng làm mốc so sánh |
| Chỉ đổi quy trình, con người | Cấp quyền xem giao dịch thẻ cho CSKH, đào tạo, thêm mẫu phiếu chuẩn |
| Tận dụng hệ thống hiện có | Cấu hình module ticket có sẵn trong CRM, nối API với hệ thống thẻ |
| Xây mới | Tự phát triển luồng tra soát trên app và màn hình xử lý nội bộ |
| Mua giải pháp | Mua phần mềm quản lý tra soát của nhà cung cấp |

### Đánh giá khả năng đáp ứng của hệ thống hiện hữu

Trước khi đề xuất xây mới, lập bảng **yêu cầu × khả năng hiện có**:

| Yêu cầu | CRM hiện tại | Mức đáp ứng | Cần làm thêm |
|---|---|---|---|
| Tạo yêu cầu tra soát và theo dõi trạng thái | Có module ticket | Đáp ứng | Cấu hình loại ticket |
| Hiển thị giao dịch thẻ của khách | Không | Không đáp ứng | API sang hệ thống thẻ |
| Cảnh báo sắp quá hạn | Có SLA cho ticket | Đáp ứng một phần | Cấu hình SLA theo loại tra soát |
| Khách tự tạo yêu cầu trên app | Không | Không đáp ứng | Phát triển trên app |

Bảng này thường cho thấy chỉ cần làm một phần, chi phí thấp hơn nhiều so với xây mới.

## Bước 2: So sánh bằng ma trận trọng số

BABOK mô tả kỹ thuật 10.16 *Decision Analysis* để so sánh các lựa chọn theo nhiều tiêu chí [[BABOK]]. Cách thông dụng là ma trận có trọng số:

1. Thống nhất **tiêu chí** và **trọng số** với người quyết định **trước khi** chấm điểm.
2. Chấm điểm từng phương án theo thang 1–5.
3. Nhân điểm với trọng số, cộng lại.

| Tiêu chí | Trọng số | Đổi quy trình | Tận dụng CRM | Xây mới | Mua |
|---|---|---|---|---|---|
| Đạt mục tiêu ≤ 7 ngày | 30% | 2 | 4 | 5 | 5 |
| Chi phí | 20% | 5 | 4 | 2 | 2 |
| Thời gian triển khai | 15% | 5 | 4 | 2 | 3 |
| Trải nghiệm khách | 15% | 1 | 3 | 5 | 4 |
| Rủi ro triển khai | 10% | 5 | 4 | 3 | 2 |
| Phù hợp kiến trúc hiện có | 10% | 5 | 5 | 4 | 2 |
| **Tổng điểm** | 100% | **3,50** | **3,95** | **3,65** | **3,35** |

Cách tính, ví dụ cột Tận dụng CRM: 4×0,3 + 4×0,2 + 4×0,15 + 3×0,15 + 4×0,1 + 5×0,1 = 1,2 + 0,8 + 0,6 + 0,45 + 0,4 + 0,5 = 3,95.

> [!WARNING]
> Ma trận chỉ tốt bằng trọng số và điểm đưa vào. Ghi rõ **căn cứ chấm** từng ô (báo giá, ước lượng của đội kỹ thuật, số liệu), và thử đổi trọng số xem thứ hạng có thay đổi không. Nếu đổi nhẹ trọng số mà thứ hạng đảo lộn, hãy nói rõ điều đó với người quyết định.

## Bước 3: Chi phí và lợi ích

BABOK mô tả kỹ thuật 10.20 *Financial Analysis*, gồm các chỉ số như chi phí của thay đổi, tổng chi phí sở hữu, ROI, thời gian hoàn vốn, giá trị hiện tại thuần [[BABOK]]. BA không cần làm như chuyên viên tài chính, nhưng cần biết các khái niệm:

| Chỉ số | Cách hiểu | Công thức đơn giản |
|---|---|---|
| Chi phí một lần | Phát triển, mua bản quyền, triển khai, đào tạo | Cộng các khoản |
| Chi phí vận hành | Bảo trì, bản quyền hằng năm, nhân sự vận hành | Theo năm |
| Lợi ích | Tiết kiệm (giờ công, phạt, chi phí giấy tờ) + tăng thu | Theo năm |
| ROI | Lợi ích thuần so với chi phí | (Tổng lợi ích − Tổng chi phí) / Tổng chi phí |
| Thời gian hoàn vốn | Bao lâu thì lợi ích bù được chi phí | Chi phí một lần / Lợi ích thuần mỗi năm (nếu đều) |
| NPV | Giá trị hiện tại của dòng tiền tương lai, có tính chi phí vốn | Σ dòng tiền năm t / (1 + r)^t − chi phí ban đầu |

**Ví dụ (giả định)**, phương án Tận dụng CRM: chi phí một lần 800 triệu; chi phí vận hành 100 triệu/năm; tiết kiệm giờ công CSKH và bộ phận thẻ 500 triệu/năm.
- Lợi ích thuần mỗi năm = 500 − 100 = 400 triệu.
- Thời gian hoàn vốn ≈ 800 / 400 = 2 năm.

> [!TIP]
> Lợi ích khó đo bằng tiền (trải nghiệm khách, giảm rủi ro tuân thủ) vẫn phải ghi ra, kèm chỉ số đo được (ví dụ số khiếu nại lên NHNN, điểm hài lòng).

## Bước 4: Viết business case

BABOK mô tả business case ở kỹ thuật 10.7 [[BABOK]]. Cấu trúc gợi ý cho một đề xuất 3–6 trang:

| # | Phần | Nội dung |
|---|---|---|
| 1 | Tóm tắt cho lãnh đạo | Vấn đề, phương án đề xuất, chi phí, lợi ích, thời gian; gói trong nửa trang |
| 2 | Vấn đề và nhu cầu | Hiện trạng có số liệu, nguyên nhân gốc (bài [Phân tích hiện trạng](#/bai/lt-17)) |
| 3 | Mục tiêu | Mục tiêu đo được, thời hạn |
| 4 | Các phương án đã xem xét | Mô tả ngắn từng phương án, kể cả "không làm gì" |
| 5 | Đánh giá | Ma trận trọng số, bảng chi phí – lợi ích, rủi ro từng phương án |
| 6 | Đề xuất | Phương án chọn và lý do; điều kiện để thành công |
| 7 | Kế hoạch sơ bộ | Các giai đoạn, mốc, nguồn lực cần |
| 8 | Rủi ro, giả định, phụ thuộc | Và cách giảm thiểu |
| 9 | Đo lường sau triển khai | Chỉ số nào, đo khi nào, ai đo |

## Phối hợp khi hoàn thiện thiết kế

Khi phương án được chọn, BA làm việc với UI/UX để hoàn thiện trải nghiệm và với đội kỹ thuật để chốt thiết kế giải pháp. Chi tiết ở bài [Làm việc với UI/UX và đội kỹ thuật](#/bai/lt-23).

## Bài tập

- [ ] Với nhu cầu "giảm thời gian chờ cấp phát vật tư cho khoa", đưa ra 4 phương án (có "không làm gì").
- [ ] Lập bảng đánh giá khả năng đáp ứng của hệ thống HIS hiện có.
- [ ] Lập ma trận trọng số 6 tiêu chí, có ghi căn cứ chấm, rồi thử đổi trọng số xem kết quả có đổi không.
- [ ] Viết phần 1 (tóm tắt cho lãnh đạo) trong tối đa 200 chữ.

## Nguồn tham khảo

- IIBA, *BABOK Guide v3*, task 6.4 (Define Change Strategy), 7.5 (Define Design Options), 7.6 (Analyze Potential Value and Recommend Solution); kỹ thuật 10.7 (Business Cases), 10.16 (Decision Analysis), 10.20 (Financial Analysis), 10.49 (Vendor Assessment).
