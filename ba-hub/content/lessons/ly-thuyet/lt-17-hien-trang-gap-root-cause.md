---
id: lt-17
title: "Phân tích hiện trạng, khoảng cách và nguyên nhân gốc"
type: ly-thuyet
stage: 2
order: 1
topic: Phân tích chiến lược
level: Trung cấp
duration: 60 phút
tools: [Draw.io, Excel]
sources: [BABOK, —]
tags: [AS-IS, TO-BE, gap analysis, root cause, 5 Whys, xương cá, phân tích hiện trạng]
summary: Cách mô tả hiện trạng và trạng thái tương lai theo BABOK, lập bảng phân tích khoảng cách theo bốn chiều quy trình, con người, hệ thống, dữ liệu, và tìm nguyên nhân gốc bằng 5 Whys và sơ đồ xương cá.
---

## Mục tiêu bài học

- Mô tả hiện trạng đủ các khía cạnh, không chỉ phần mềm.
- Xác định trạng thái tương lai đo được.
- Lập bảng phân tích khoảng cách (gap analysis).
- Dùng 5 Whys và sơ đồ xương cá để tìm nguyên nhân gốc trước khi đề xuất giải pháp.

## Vì sao phải phân tích hiện trạng?

Đơn vị đề xuất thường mang tới **giải pháp** ("cần thêm màn hình X"), ít khi mang tới **vấn đề**. Nếu BA làm ngay theo đề xuất, rất dễ xây đúng thứ được yêu cầu nhưng không giải quyết được vấn đề thật. Phân tích hiện trạng giúp BA trả lời: vấn đề là gì, lớn cỡ nào, do đâu mà ra.

BABOK đặt việc này trong vùng kiến thức Strategy Analysis: task 6.1 *Analyze Current State* và 6.2 *Define Future State* [[BABOK]].

## Bước 1: Mô tả hiện trạng (AS-IS)

BABOK gợi ý nhìn hiện trạng qua nhiều yếu tố, không chỉ hệ thống [[BABOK]]. Diễn giải thành danh sách câu hỏi:

| Khía cạnh | Câu hỏi | Nguồn thông tin |
|---|---|---|
| Nhu cầu kinh doanh | Vấn đề hay cơ hội là gì? Ảnh hưởng tới doanh thu, chi phí, rủi ro thế nào? | Phỏng vấn sponsor, số liệu kinh doanh |
| Quy trình | Việc đang được làm qua những bước nào, ai làm, mất bao lâu? | Quan sát, sơ đồ BPMN AS-IS |
| Con người, tổ chức | Ai tham gia, kỹ năng ra sao, ai ra quyết định? | Sơ đồ tổ chức, phỏng vấn |
| Hệ thống, công nghệ | Đang dùng hệ thống nào, giới hạn gì? | Tài liệu hệ thống, đội IT |
| Dữ liệu | Dữ liệu nằm ở đâu, chất lượng thế nào? | SQL, báo cáo hiện có |
| Chính sách, quy định | Quy định nội bộ và pháp luật nào chi phối? | Pháp chế, văn bản |
| Hạ tầng bên ngoài | Đối tác, nhà cung cấp, kênh bên ngoài | Hợp đồng, tài liệu tích hợp |

> [!TIP]
> Luôn có **số liệu** cho hiện trạng: thời gian xử lý, tỷ lệ lỗi, số khiếu nại, chi phí. Không có số liệu thì không chứng minh được giải pháp có tác dụng.

## Bước 2: Xác định trạng thái tương lai (TO-BE)

Trạng thái tương lai mô tả tổ chức **trông như thế nào sau thay đổi**: mục tiêu đo được, quy trình mới, năng lực mới, ràng buộc phải giữ [[BABOK]]. Mỗi mục tiêu nên có chỉ số, giá trị hiện tại, giá trị mục tiêu và thời hạn (xem bài [Cấu trúc BRD](#/bai/lt-08)).

## Bước 3: Phân tích khoảng cách

Phân tích khoảng cách so sánh hiện trạng với tương lai để biết **cần thay đổi gì**. Đây là cách làm thông dụng trong ngành [[—]], thường kẻ thành bảng:

**Ví dụ: tra soát khiếu nại giao dịch thẻ** (số liệu giả định)

| Chiều | Hiện trạng | Tương lai | Khoảng cách | Hướng xử lý |
|---|---|---|---|---|
| Quy trình | Khách gọi tổng đài, CSKH ghi phiếu giấy, chuyển email cho bộ phận thẻ | Khách tạo yêu cầu tra soát trên app; hệ thống tự chuyển đúng bộ phận | Không có kênh tự phục vụ; chuyển tay | Thiết kế luồng tra soát online |
| Con người | CSKH phải tự tra cứu ở 3 hệ thống | CSKH xem đủ thông tin trên một màn hình | Thiếu màn hình tổng hợp | Màn hình hồ sơ tra soát cho CSKH |
| Hệ thống | Hệ thống thẻ và CRM không kết nối | Yêu cầu tra soát đồng bộ hai chiều | Chưa có giao tiếp | API giữa CRM và hệ thống thẻ |
| Dữ liệu | Không đo được thời gian xử lý từng bước | Đo được thời gian từng bước, cảnh báo sắp quá hạn | Không có dữ liệu trạng thái | Lưu lịch sử trạng thái yêu cầu |
| Kết quả | Trung bình 15 ngày/yêu cầu | Tối đa 7 ngày cho 90% yêu cầu | 8 ngày | Đo lại sau 3 tháng chạy |

## Bước 4: Tìm nguyên nhân gốc

Trước khi lấp khoảng cách, hỏi: **vì sao** hiện trạng lại như vậy? Nếu chỉ chữa triệu chứng, vấn đề sẽ quay lại. BABOK mô tả kỹ thuật này ở 10.40 *Root Cause Analysis*, trong đó nêu hai công cụ phổ biến là sơ đồ xương cá và 5 Whys [[BABOK]].

### 5 Whys (5 lần hỏi "Vì sao?")

Hỏi "vì sao" liên tiếp, mỗi câu trả lời là đầu vào của câu hỏi sau, cho tới khi gặp nguyên nhân mà tổ chức **có thể hành động được**. Con số 5 chỉ là gợi ý, không bắt buộc.

| Lần | Câu hỏi | Trả lời |
|---|---|---|
| 1 | Vì sao tra soát mất 15 ngày? | Vì phiếu chờ lâu ở bộ phận thẻ |
| 2 | Vì sao phiếu chờ lâu? | Vì bộ phận thẻ phải gọi lại khách hỏi thêm thông tin |
| 3 | Vì sao phải hỏi thêm? | Vì phiếu thiếu mã giao dịch và thời điểm giao dịch |
| 4 | Vì sao phiếu thiếu thông tin đó? | Vì CSKH ghi theo lời khách kể, không tra được giao dịch |
| 5 | Vì sao CSKH không tra được? | Vì CSKH không có quyền xem lịch sử giao dịch thẻ |

→ Nguyên nhân gốc: **thiếu quyền và công cụ tra cứu cho CSKH**, chứ không phải bộ phận thẻ làm chậm.

> [!WARNING]
> 5 Whys dễ đi theo một đường duy nhất và bỏ sót nguyên nhân khác. Kết hợp với sơ đồ xương cá để nhìn đủ các nhóm nguyên nhân.

### Sơ đồ xương cá (Ishikawa)

Đặt vấn đề ở "đầu cá", các nhóm nguyên nhân ở "xương". Các nhóm hay dùng: con người, quy trình, hệ thống, dữ liệu, chính sách, bên ngoài.

```mermaid
flowchart LR
  P1[Con người<br/>• CSKH chưa được đào tạo về thẻ] --> V
  P2[Quy trình<br/>• Chuyển phiếu qua email<br/>• Không có hạn xử lý từng bước] --> V
  P3[Hệ thống<br/>• CSKH không xem được giao dịch thẻ<br/>• CRM không nối hệ thống thẻ] --> V
  P4[Dữ liệu<br/>• Phiếu thiếu mã giao dịch] --> V
  P5[Bên ngoài<br/>• Chờ phản hồi tổ chức thẻ quốc tế] --> V
  V(((Tra soát<br/>mất 15 ngày)))
```

Sau khi vẽ, cùng các bên chấm điểm mức ảnh hưởng của từng nguyên nhân, chọn vài nguyên nhân lớn nhất để xử lý trước.

## Kết quả cần có sau bài này

| Sản phẩm | Dùng cho |
|---|---|
| Mô tả hiện trạng có số liệu | Phần Bối cảnh trong BRD |
| Mục tiêu tương lai đo được | Phần Mục tiêu kinh doanh trong BRD |
| Bảng khoảng cách | Đầu vào cho đề xuất phương án (bài [Đề xuất và đánh giá phương án](#/bai/lt-21)) |
| Nguyên nhân gốc | Lý do chọn giải pháp, tránh làm sai chỗ |

## Bài tập

- [ ] Chọn quy trình **cấp phát vật tư cho khoa** hoặc **mở thẻ tín dụng tại quầy**. Viết hiện trạng đủ 7 khía cạnh, có ít nhất 3 số liệu.
- [ ] Lập bảng khoảng cách theo 4 chiều.
- [ ] Làm 5 Whys cho vấn đề lớn nhất, rồi vẽ sơ đồ xương cá đủ 5 nhóm.

## Nguồn tham khảo

- IIBA, *BABOK Guide v3*, task 6.1 (Analyze Current State), 6.2 (Define Future State); kỹ thuật 10.40 (Root Cause Analysis), 10.34 (Process Analysis).
- Kaoru Ishikawa, *Guide to Quality Control* (sơ đồ nhân quả). Taiichi Ohno, *Toyota Production System* (5 Whys).
