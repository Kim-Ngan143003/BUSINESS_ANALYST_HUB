---
id: pv-05
title: "Quản lý yêu cầu, thay đổi và công cụ (Jira, Confluence)"
topic: Quản lý yêu cầu
level: Trung cấp
order: 5
summary: Câu hỏi về vòng đời yêu cầu, ưu tiên hóa, review, truy vết, quản lý phiên bản, xử lý yêu cầu thay đổi và cách dùng Jira, Confluence để quản lý tài liệu.
sources: [BABOK, ISO, Scrum, Tool, —]
related: [lt-24, lt-26, th-03, th-04, th-10, th-11, th-12]
---

JD có câu "xây dựng, cập nhật và **quản lý** tài liệu… theo kết quả review hoặc thay đổi đã được phê duyệt". Nhóm câu hỏi này kiểm tra xem bạn giữ được tài liệu luôn đúng trong suốt dự án không.

### [Kiến thức] Bạn ưu tiên hóa yêu cầu như thế nào?

**Người phỏng vấn muốn biết:** bạn có căn cứ, không ưu tiên theo cảm tính hay theo người nói to nhất.

**Ý chính nên nêu**
- Căn cứ: lợi ích, thiệt hại nếu không làm, chi phí, rủi ro, phụ thuộc, tính cấp bách, độ ổn định, yêu cầu tuân thủ [[BABOK]].
- Kỹ thuật phổ biến: MoSCoW (Must, Should, Could, Won't lần này), có nguồn gốc từ DSDM [[—]].
- Yêu cầu tuân thủ quy định luôn là Must.
- Người quyết định thứ tự cuối cùng là PO hoặc sponsor; BA cung cấp phân tích.

**Trả lời mẫu**

> "Em dùng MoSCoW nhưng luôn ghi căn cứ cho từng mục Must, ví dụ 'bắt buộc theo quy định xác thực giao dịch'. Nếu gần như mọi thứ đều là Must, em sẽ đề nghị các bên xếp hạng lại, vì như vậy thật ra chưa có ưu tiên nào cả."

**Ôn lại:** [LT-24](#/bai/lt-24)

### [Kiến thức] Truy vết yêu cầu là gì? Vì sao cần?

**Người phỏng vấn muốn biết:** bạn quản lý được tài liệu lớn, nhiều thay đổi.

**Ý chính nên nêu**
- Truy vết là nối mỗi yêu cầu với nguồn gốc (ngược) và với thiết kế, mã, ca kiểm thử (xuôi) [[BABOK]].
- Lợi ích: biết yêu cầu nào chưa có story, story nào chưa có ca kiểm thử; khi có thay đổi thì biết ngay cái gì bị ảnh hưởng.
- Công cụ: ma trận truy vết (RTM) trên Excel, hoặc liên kết trên Jira và Confluence.

**Ôn lại:** [TH-12](#/bai/th-12)

### [Kiến thức] Bạn tổ chức review tài liệu thế nào?

**Người phỏng vấn muốn biết:** bạn có quy trình chất lượng cho chính tài liệu của mình.

**Ý chính nên nêu**
- Chọn hình thức theo mức rủi ro: kiểm tra chính thức (inspection) cho phần luồng tiền, tuân thủ; đi qua (walkthrough) để chốt; chuyển đọc lần lượt cho người ở xa [[BABOK]].
- Gửi trước 1–2 ngày, nói rõ ai xem phần nào, kèm danh sách kiểm tra.
- Ghi nhật ký review: vị trí, góp ý, người góp ý, mức độ, cách xử lý, trạng thái.
- Xử lý hết góp ý mức cao trước khi xin duyệt.

**Ôn lại:** [LT-24](#/bai/lt-24)

### [Tình huống] Giữa Sprint, nghiệp vụ muốn thêm một yêu cầu "nhỏ thôi". Bạn làm gì?

**Người phỏng vấn muốn biết:** bạn bảo vệ được phạm vi mà vẫn hợp tác.

**Ý chính nên nêu**
- Ghi nhận, không từ chối ngay, cũng không hứa ngay.
- Làm rõ nhu cầu và mức độ gấp; ước lượng tác động cùng đội.
- Theo Scrum, phạm vi Sprint có thể được làm rõ và thương lượng lại với PO khi hiểu thêm, nhưng không được làm hỏng Sprint Goal [[Scrum]].
- Thường đưa vào backlog cho Sprint sau; nếu thật sự gấp (ví dụ quy định), PO quyết định đổi phạm vi.

**Trả lời mẫu**

> "Em ghi nhận và hỏi vì sao cần gấp. Sau đó em cùng đội ước lượng xem có ảnh hưởng Sprint Goal không. Nếu không gấp, em đưa vào backlog để PO xếp cho Sprint sau. Nếu là yêu cầu bắt buộc theo quy định, em đưa cho PO quyết định có đổi phạm vi Sprint hay không, và ghi lại quyết định đó."

**Ôn lại:** [LT-24](#/bai/lt-24), [LT-03](#/bai/lt-03)

### [Kiến thức] Baseline là gì? Bạn quản lý phiên bản tài liệu thế nào?

**Người phỏng vấn muốn biết:** bạn có kỷ luật quản lý tài liệu.

**Ý chính nên nêu**
- Baseline: bộ yêu cầu đã duyệt tại một thời điểm, làm mốc so sánh thay đổi.
- Quy ước phiên bản: 0.x nháp; 1.0 bản duyệt đầu; 1.1, 1.2 sửa nhỏ đã duyệt; 2.0 thay đổi lớn.
- Bảng lịch sử thay đổi: ngày, người sửa, nội dung, mã CR, người duyệt.
- Sửa có Track Changes (Word) hoặc so sánh phiên bản (Confluence); không sửa bản đã duyệt khi chưa có CR.

**Ôn lại:** [LT-24](#/bai/lt-24), [TH-09](#/bai/th-09)

### [Kiến thức] Bạn dùng Jira và Confluence thế nào để quản lý yêu cầu?

**Người phỏng vấn muốn biết:** bạn dùng được công cụ ngay, không cần đào tạo nhiều.

**Ý chính nên nêu**
- Confluence: tài liệu dài và dùng chung (BRD, quy trình, quy tắc, từ điển dữ liệu, biên bản, nhật ký quyết định).
- Jira: từng story làm trong một Sprint, trạng thái, người làm, phiên bản phát hành, liên kết phụ thuộc.
- Nguyên tắc: **một thông tin chỉ có một nơi gốc**, nơi kia liên kết tới.
- Kể 1–2 thao tác cụ thể: viết JQL lọc story chờ review, dùng Page Properties Report làm sổ yêu cầu tự cập nhật [[Tool]].

**Ôn lại:** [LT-26](#/bai/lt-26), [TH-10](#/bai/th-10), [TH-11](#/bai/th-11)

### [Kiến thức] Một yêu cầu nên có những thuộc tính gì để quản lý được?

**Người phỏng vấn muốn biết:** bạn biết thiết kế kho yêu cầu.

**Ý chính nên nêu**
- Mã duy nhất, tác giả, người sở hữu, độ ưu tiên, độ phức tạp, rủi ro, nguồn, độ ổn định, trạng thái, mức khẩn cấp [[BABOK]].
- Thuộc tính **lý do** (rationale) cũng được ISO/IEC/IEEE 29148 nhắc tới và rất hữu ích về sau [[ISO]].
- Chỉ chọn 5–8 thuộc tính nhóm thật sự dùng để lọc và báo cáo.

**Ôn lại:** [LT-26](#/bai/lt-26)

### [Tình huống] Dev nói yêu cầu của bạn "không làm được". Bạn phản ứng thế nào?

**Người phỏng vấn muốn biết:** bạn hợp tác với kỹ thuật, không cứng nhắc nhưng giữ được giá trị cho nghiệp vụ.

**Ý chính nên nêu**
- Hỏi rõ "không làm được" vì sao: giới hạn kỹ thuật, chi phí, thời gian, hay hiểu sai yêu cầu.
- Quay về nhu cầu gốc: có cách khác đạt cùng mục đích không.
- Đưa các phương án và đánh đổi cho người quyết định; cập nhật tài liệu theo quyết định.

**Trả lời mẫu**

> "Em hỏi lại phần nào khó và khó ở đâu. Nhiều khi vướng ở cách em mô tả giải pháp chứ không phải ở nhu cầu, nên em quay lại nhu cầu gốc và cùng dev tìm cách khác. Nếu vẫn phải đánh đổi, em ghi các phương án kèm chi phí và ảnh hưởng để PO quyết định."

**Ôn lại:** [LT-21](#/bai/lt-21), [LT-23](#/bai/lt-23)
