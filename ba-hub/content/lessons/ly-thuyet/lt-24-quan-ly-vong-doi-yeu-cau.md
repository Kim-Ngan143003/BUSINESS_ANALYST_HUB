---
id: lt-24
title: "Quản lý vòng đời yêu cầu: review, ưu tiên, thay đổi, phiên bản"
type: ly-thuyet
stage: 2
order: 8
topic: Quản lý yêu cầu
level: Trung cấp
duration: 70 phút
tools: [Jira, Confluence, Word]
sources: [BABOK, ISO, —]
tags: [requirements management, review, ưu tiên, MoSCoW, change request, baseline, truy vết, phê duyệt, phiên bản]
summary: Năm task quản lý vòng đời yêu cầu theo BABOK, các hình thức review tài liệu, cách ưu tiên hóa bằng MoSCoW và các tiêu chí khác, quy trình xử lý yêu cầu thay đổi, baseline và quản lý phiên bản tài liệu.
---

## Mục tiêu bài học

- Biết vòng đời một yêu cầu từ lúc ghi nhận tới lúc ngừng sử dụng.
- Tổ chức một buổi review tài liệu hiệu quả.
- Ưu tiên hóa yêu cầu có căn cứ.
- Xử lý yêu cầu thay đổi theo quy trình, cập nhật tài liệu đúng cách.

JD ghi BA "xây dựng, cập nhật và **quản lý** tài liệu… cập nhật tài liệu **theo kết quả review hoặc thay đổi đã được phê duyệt**". Viết xong tài liệu mới là nửa đường; giữ cho tài liệu đúng suốt dự án là nửa còn lại.

## Năm task của Requirements Life Cycle Management

BABOK dành Chương 5 cho vùng kiến thức này [[BABOK]]:

| Task | Việc cụ thể | Sản phẩm |
|---|---|---|
| 5.1 Truy vết | Nối yêu cầu với nguồn gốc, thiết kế, ca kiểm thử | Ma trận truy vết |
| 5.2 Duy trì | Giữ yêu cầu đúng, nhất quán; tái sử dụng yêu cầu dùng chung | Kho yêu cầu cập nhật |
| 5.3 Ưu tiên hóa | Xếp thứ tự quan trọng | Danh sách có độ ưu tiên |
| 5.4 Đánh giá thay đổi | Phân tích tác động của đề nghị thay đổi | Đánh giá tác động, khuyến nghị |
| 5.5 Phê duyệt | Lấy sự đồng ý của người có thẩm quyền | Yêu cầu đã duyệt, quyết định được ghi lại |

Cách quản lý (ai duyệt, duyệt thế nào, thay đổi đi qua đâu) nên được thống nhất từ đầu dự án; BABOK gọi đó là lập kế hoạch quản trị phân tích nghiệp vụ, task 3.3 [[BABOK]].

```mermaid
stateDiagram-v2
  state "Nháp" as Nhap
  state "Đang review" as Review
  state "Đã duyệt (baseline)" as Duyet
  state "Đang thay đổi" as ThayDoi
  state "Đã triển khai" as TrienKhai
  state "Ngừng sử dụng" as Ngung
  [*] --> Nhap
  Nhap --> Review: Gửi review
  Review --> Nhap: Cần sửa
  Review --> Duyet: Được phê duyệt
  Duyet --> ThayDoi: CR được chấp thuận
  ThayDoi --> Review
  Duyet --> TrienKhai: Đưa vào sử dụng
  TrienKhai --> ThayDoi: CR mới
  TrienKhai --> Ngung
```

## Review tài liệu

BABOK mô tả kỹ thuật 10.37 *Reviews* với nhiều hình thức, từ trang trọng tới nhẹ nhàng [[BABOK]]:

| Hình thức | Cách làm | Dùng khi |
|---|---|---|
| Kiểm tra chính thức (inspection) | Người review được giao vai, dùng danh sách kiểm tra, ghi lỗi có hệ thống | Tài liệu quan trọng, rủi ro cao (luồng tiền, tuân thủ) |
| Đi qua chính thức (formal walkthrough) | Tác giả trình bày từng phần cho nhóm, nhóm góp ý | Chốt BRD, FSD trước khi duyệt |
| Đi qua không chính thức | Trình bày nhanh, ít chuẩn bị | Bản nháp sớm |
| Tự rà soát (desk check) | Một người khác đọc độc lập | Phần nhỏ, sửa đổi nhỏ |
| Chuyển đọc lần lượt (pass around) | Gửi tài liệu cho từng người góp ý | Người review ở nhiều nơi |

Để buổi review có kết quả:

1. Gửi tài liệu **trước ít nhất 1–2 ngày**, nói rõ phần nào cần xem và ai xem phần nào.
2. Kèm **danh sách kiểm tra** (ví dụ 9 đặc tính yêu cầu tốt của ISO/IEC/IEEE 29148 [[ISO]], hoặc danh sách ở bài [Xây dựng FSD](#/bai/lt-14)).
3. Ghi mọi góp ý vào **nhật ký review**, có người xử lý và trạng thái.

| # | Vị trí | Góp ý | Người góp ý | Mức | Xử lý | Trạng thái |
|---|---|---|---|---|---|---|
| 1 | FN-TRF-02, bước 7a | Chưa nói khi nào hoàn tiền nếu đối soát lệch | Vận hành | Cao | Thêm luồng đối soát vào mục 4.3.7 | Đã sửa |
| 2 | Bảng trường, trường 7 | Giới hạn 100 ký tự lấy từ đâu? | Kỹ thuật | Trung bình | Xác nhận với đội Thanh toán | Đang mở |

## Ưu tiên hóa

BABOK liệt kê các căn cứ để ưu tiên: lợi ích, thiệt hại nếu không làm, chi phí, rủi ro, phụ thuộc, tính cấp bách về thời gian, độ ổn định của yêu cầu, và yêu cầu tuân thủ quy định hay chính sách [[BABOK]]. Kỹ thuật 10.33 *Prioritization* mô tả các cách làm như nhóm, xếp hạng, khoanh theo thời gian hoặc ngân sách, và đàm phán [[BABOK]].

Cách nhóm phổ biến nhất là **MoSCoW**, có nguồn gốc từ phương pháp DSDM [[—]]:

| Nhóm | Nghĩa | Ví dụ (chuyển tiền liên ngân hàng) |
|---|---|---|
| **M**ust have | Không có thì không ra mắt được | Truy vấn tên người nhận; xác thực theo quy định |
| **S**hould have | Quan trọng nhưng có cách tạm thay thế | Lưu danh bạ người nhận |
| **C**ould have | Có thì tốt, bỏ không ảnh hưởng lớn | Gợi ý nội dung chuyển khoản |
| **W**on't have (lần này) | Đã thống nhất là chưa làm đợt này | Đặt lịch chuyển tiền |

> [!WARNING]
> Yêu cầu tuân thủ quy định luôn là Must, không đem ra thương lượng. DSDM khuyên phần Must không nên chiếm quá khoảng 60% công sức của một đợt; nếu gần như mọi thứ đều là Must, nhiều khả năng việc ưu tiên chưa thật sự được làm.

## Quy trình xử lý yêu cầu thay đổi

Sau khi tài liệu được duyệt, mọi thay đổi đi qua **yêu cầu thay đổi** (change request, CR). Đây là cách giữ cho phạm vi, chi phí và tài liệu luôn khớp nhau.

```mermaid
flowchart LR
  A[Ghi nhận CR] --> B[BA phân tích tác động]
  B --> C{Hội đồng / người<br/>có thẩm quyền quyết định}
  C -- Chấp thuận --> D[Cập nhật tài liệu,<br/>nâng phiên bản]
  C -- Từ chối / hoãn --> E[Ghi lại quyết định,<br/>báo người đề xuất]
  D --> F[Cập nhật truy vết,<br/>báo đội dev, test]
```

**Mẫu phiếu CR**

| Mục | Nội dung |
|---|---|
| Mã CR, ngày | CR-015, 05/02/2027 |
| Người đề xuất | Khối Bán lẻ |
| Nội dung thay đổi | Thêm xác thực sinh trắc học khi đổi hạn mức tăng |
| Lý do | Theo khuyến nghị của Khối Rủi ro sau sự cố chiếm đoạt tài khoản |
| Yêu cầu bị ảnh hưởng | FR-LIM-03, BRU-LIM-02; màn hình SCR-LIM-02; ca kiểm thử TC-LIM-03-xx |
| Tác động | Hệ thống: App, dịch vụ hạn mức. Công sức: khoảng 8 ngày công. Tiến độ: lùi phát hành 1 tuần |
| Phương án | (1) Làm ngay trong phát hành này; (2) Làm ở phát hành sau, tạm giới hạn mức tăng tối đa |
| Khuyến nghị của BA | Phương án 1, vì liên quan rủi ro chiếm đoạt tiền |
| Quyết định | Chấp thuận phương án 1 – Giám đốc Khối Bán lẻ, 07/02/2027 |

## Baseline và phiên bản

- **Baseline** là bộ yêu cầu đã được duyệt tại một thời điểm, làm mốc để so sánh mọi thay đổi sau này.
- Đánh số phiên bản theo quy ước thống nhất, ví dụ: 0.x là nháp; 1.0 là bản duyệt đầu; 1.1, 1.2 là thay đổi nhỏ đã duyệt; 2.0 là thay đổi lớn.
- Mỗi phiên bản có **dòng trong bảng lịch sử thay đổi**: ngày, người sửa, nội dung, mã CR, người duyệt.
- Trong tài liệu Word, bật **Track Changes** khi sửa theo CR để người duyệt thấy chính xác chỗ đổi (bài [Mẫu FSD trên Word](#/bai/th-09)). Trên Confluence, dùng lịch sử trang để so sánh phiên bản.
- Không sửa thẳng vào bản đã duyệt mà không có CR, dù chỉ là "sửa nhỏ".

## Truy vết khi có thay đổi

Ma trận truy vết (bài [Cấu trúc SRS](#/bai/lt-09)) giúp trả lời nhanh khi có CR: yêu cầu này nằm ở màn hình nào, API nào, ca kiểm thử nào. Không có truy vết, BA phải dò lại toàn bộ tài liệu bằng tay và rất dễ sót.

## Bài tập

- [ ] Chọn một tài liệu bạn đã viết, tổ chức một buổi review với hai người, ghi nhật ký review theo mẫu.
- [ ] Xếp 12 yêu cầu của dự án quản lý vật tư theo MoSCoW, ghi căn cứ cho mỗi mục Must.
- [ ] Viết một phiếu CR đầy đủ cho thay đổi "thêm cảnh báo vật tư sắp hết hạn sử dụng".
- [ ] Cập nhật tài liệu theo CR đó với Track Changes, nâng phiên bản và ghi bảng lịch sử thay đổi.

## Nguồn tham khảo

- IIBA, *BABOK Guide v3*, Chương 5 (task 5.1–5.5), task 3.3 (Plan Business Analysis Governance), 3.4 (Plan Business Analysis Information Management); kỹ thuật 10.33 (Prioritization), 10.37 (Reviews).
- ISO/IEC/IEEE 29148:2018, mục 5.2 (đặc tính của yêu cầu) và phần quy trình quản lý yêu cầu.
- DSDM Consortium (Agile Business Consortium), *The DSDM Agile Project Framework*, phần MoSCoW Prioritisation.
