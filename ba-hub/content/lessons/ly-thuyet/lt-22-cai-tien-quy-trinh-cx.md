---
id: lt-22
title: "Tối ưu quy trình và nâng cao trải nghiệm khách hàng"
type: ly-thuyet
stage: 2
order: 6
topic: Đề xuất giải pháp
level: Trung cấp
duration: 65 phút
tools: [Draw.io, Excel]
sources: [BABOK, —]
tags: [process analysis, lãng phí, Lean, customer journey map, hành trình khách hàng, NPS, CSAT, KPI]
summary: Phân tích quy trình để tìm bước không tạo giá trị, điểm nghẽn và lãng phí; vẽ bản đồ hành trình khách hàng để thấy điểm đau; và chọn chỉ số đo hiệu quả vận hành và trải nghiệm khách hàng.
---

## Mục tiêu bài học

- Phân tích một quy trình AS-IS để tìm cơ hội cải tiến.
- Nhận ra các dạng lãng phí thường gặp trong quy trình ngân hàng.
- Vẽ bản đồ hành trình khách hàng và tìm điểm đau.
- Chọn chỉ số đo cho hiệu quả vận hành và trải nghiệm khách hàng.

JD ghi BA đề xuất giải pháp "nhằm tối ưu hóa hiệu quả vận hành, nâng cao trải nghiệm khách hàng". Hai mục tiêu này nhìn cùng một quy trình từ hai phía: **phía trong** (ngân hàng tốn bao nhiêu công sức) và **phía ngoài** (khách cảm thấy thế nào).

## Phần 1: Phân tích quy trình

BABOK mô tả kỹ thuật 10.34 *Process Analysis* để đánh giá quy trình về hiệu quả và tìm cơ hội thay đổi [[BABOK]]. Bắt đầu từ sơ đồ BPMN AS-IS (bài [BPMN 2.0](#/bai/lt-12)), rồi gắn số liệu cho từng bước.

### Phân tích giá trị từng bước

Phân loại mỗi bước [[—]]:

- **Tạo giá trị cho khách**: khách sẵn sàng "trả tiền" cho bước này (ví dụ: giải ngân).
- **Cần cho kinh doanh**: không tạo giá trị trực tiếp nhưng bắt buộc (ví dụ: kiểm tra phòng chống rửa tiền).
- **Không tạo giá trị**: có thể bỏ (ví dụ: nhập lại dữ liệu đã có).

**Ví dụ: quy trình giải ngân vay tiêu dùng tại chi nhánh** (số liệu giả định)

| # | Bước | Ai | Thời gian làm | Thời gian chờ trước bước | Loại |
|---|---|---|---|---|---|
| 1 | Nhận hồ sơ giấy, scan | Chuyên viên QHKH | 20 phút | — | Cần cho KD |
| 2 | Nhập thông tin vào LOS | Chuyên viên QHKH | 25 phút | 0,5 ngày | Không tạo giá trị (nhập lại dữ liệu đã có trên CCCD và hồ sơ) |
| 3 | Tra cứu thông tin tín dụng | Chuyên viên QHKH | 10 phút | 0,5 ngày | Cần cho KD |
| 4 | Thẩm định | Chuyên viên thẩm định | 60 phút | 2 ngày | Tạo giá trị |
| 5 | Trình duyệt | Trưởng phòng | 10 phút | 1 ngày | Cần cho KD |
| 6 | In hợp đồng, hẹn khách ký | Chuyên viên QHKH | 30 phút | 1 ngày | Cần cho KD |
| 7 | Giải ngân | Giao dịch viên | 15 phút | 0,5 ngày | Tạo giá trị |

Nhìn bảng: tổng thời gian **làm** chưa tới 3 giờ, nhưng tổng thời gian **chờ** là 5,5 ngày. Cải tiến lớn nhất thường nằm ở thời gian chờ, không ở tốc độ làm từng bước.

### Các dạng lãng phí

Hệ thống sản xuất Toyota (nền tảng của Lean) nêu các dạng lãng phí; nhiều tài liệu Lean liệt kê thành 8 loại [[—]]. Diễn giải sang bối cảnh ngân hàng:

| Lãng phí | Trong ngân hàng trông như thế nào |
|---|---|
| Chờ đợi | Hồ sơ nằm chờ duyệt, chờ chữ ký |
| Làm lại (lỗi) | Hồ sơ bị trả về vì thiếu giấy tờ |
| Xử lý thừa | Nhập cùng một thông tin vào ba hệ thống |
| Vận chuyển | Chuyển hồ sơ giấy giữa chi nhánh và hội sở |
| Tồn đọng | Hàng trăm yêu cầu đang dở dang trong hàng chờ |
| Di chuyển thừa | Nhân viên chuyển qua lại giữa nhiều màn hình để tra một thông tin |
| Làm quá mức cần | In và lưu báo cáo không ai đọc |
| Không dùng hết năng lực người | Chuyên viên thẩm định mất thời gian làm việc nhập liệu |

### Hướng cải tiến thường gặp

| Hướng | Ví dụ |
|---|---|
| Bỏ bước | Bỏ bước nhập lại, lấy dữ liệu từ chip CCCD và hồ sơ online |
| Gộp bước | Gộp tra cứu tín dụng vào lúc nhận hồ sơ, tự động |
| Làm song song | Thẩm định và chuẩn bị hợp đồng chạy song song |
| Tự động hóa | Tự duyệt khoản vay nhỏ theo bảng quyết định (bài [Quy tắc nghiệp vụ](#/bai/lt-19)) |
| Chuyển cho khách tự làm | Khách tự tải giấy tờ lên app, tự ký hợp đồng điện tử |
| Đặt hạn xử lý | Mỗi bước có thời hạn, cảnh báo khi sắp quá hạn |

> [!WARNING]
> Bước "cần cho kinh doanh" như kiểm tra tuân thủ, phòng chống rửa tiền **không được bỏ**. Chỉ có thể làm nó nhanh hơn, tự động hơn, hoặc làm ở thời điểm ít làm phiền khách hơn.

## Phần 2: Bản đồ hành trình khách hàng

Bản đồ hành trình khách hàng (customer journey map) mô tả trải nghiệm qua từng giai đoạn **từ góc nhìn khách**: khách làm gì, chạm vào kênh nào, nghĩ gì, cảm thấy gì [[—]]. Quy trình BPMN cho thấy ngân hàng làm gì; hành trình khách cho thấy khách trải qua điều đó ra sao.

| | Tìm hiểu | Nộp hồ sơ | Chờ duyệt | Nhận tiền |
|---|---|---|---|---|
| **Khách làm gì** | Xem lãi suất trên website; gọi tổng đài hỏi điều kiện | Ra chi nhánh nộp giấy tờ; bị yêu cầu bổ sung | Chờ, gọi hỏi tiến độ | Ra chi nhánh ký hợp đồng; nhận tiền vào tài khoản |
| **Kênh** | Website, tổng đài | Chi nhánh | Tổng đài | Chi nhánh, app |
| **Khách nghĩ** | "Mình có đủ điều kiện không?" | "Sao không nói trước cần giấy gì?" | "Hồ sơ tới đâu rồi?" | "Lại phải xin nghỉ làm lần nữa" |
| **Cảm xúc (1–5)** | 😐 3–4 | 😞 1–2 | 😞 1–2 | 🙂 2 → 5 |
| **Điểm đau** | Điều kiện vay khó hiểu | Thiếu danh sách giấy tờ rõ ràng; phải đi lại | Không có thông tin tiến độ | Phải ra chi nhánh lần hai |
| **Cơ hội** | Công cụ kiểm tra điều kiện trên website | Danh sách giấy tờ theo từng trường hợp; nộp online | Thông báo tiến độ qua app, SMS | Ký hợp đồng điện tử |

Mỗi cột là một giai đoạn, mỗi hàng là một góc nhìn. Hàng **cảm xúc** cho thấy chỗ khách khó chịu nhất; những chỗ điểm thấp là **điểm đau**. Ở đây có ba điểm đau rõ: phải bổ sung giấy tờ, không biết tiến độ, phải ra chi nhánh hai lần. Hàng **cơ hội** biến mỗi điểm đau thành một hướng cải tiến. Dữ liệu lấy từ phỏng vấn khách, khảo sát, ghi âm tổng đài, số liệu bỏ ngang trên app.

## Phần 3: Đo hiệu quả

BABOK mô tả kỹ thuật 10.28 *Metrics and KPIs* [[BABOK]]. Chọn chỉ số cho cả hai phía:

| Phía | Chỉ số | Ý nghĩa |
|---|---|---|
| Vận hành | Thời gian xử lý trọn vòng | Từ lúc khách nộp tới lúc nhận tiền |
| Vận hành | Tỷ lệ làm lại | % hồ sơ bị trả về bổ sung |
| Vận hành | Chi phí mỗi hồ sơ | Giờ công × đơn giá |
| Vận hành | Tỷ lệ tự động | % hồ sơ duyệt không cần người |
| Trải nghiệm | CSAT | Mức hài lòng sau một lần tương tác |
| Trải nghiệm | NPS | Khả năng khách giới thiệu ngân hàng cho người khác (thang 0–10) |
| Trải nghiệm | Tỷ lệ bỏ ngang | % khách bắt đầu nhưng không hoàn tất trên app |
| Trải nghiệm | Số lần liên hệ để hỏi tiến độ | Phản ánh độ minh bạch của quy trình |

NPS do Fred Reichheld giới thiệu năm 2003 [[—]].

> [!TIP]
> Đo **trước** khi thay đổi để có mốc so sánh, và hẹn ngày đo lại sau khi chạy. Không có mốc thì không chứng minh được cải tiến.

## Bài tập

- [ ] Lấy quy trình **cấp phát vật tư cho khoa**: lập bảng giá trị từng bước có thời gian làm và thời gian chờ.
- [ ] Gắn mỗi vấn đề tìm được với một dạng lãng phí và một hướng cải tiến.
- [ ] Vẽ bản đồ hành trình của **điều dưỡng** khi yêu cầu vật tư, tìm 3 điểm đau.
- [ ] Chọn 3 chỉ số vận hành và 2 chỉ số trải nghiệm để đo trước và sau cải tiến.

## Nguồn tham khảo

- IIBA, *BABOK Guide v3*, kỹ thuật 10.28 (Metrics and KPIs), 10.34 (Process Analysis), 10.35 (Process Modelling).
- Taiichi Ohno, *Toyota Production System: Beyond Large-Scale Production*, 1988.
- Fred Reichheld, "The One Number You Need to Grow", *Harvard Business Review*, 12/2003.
