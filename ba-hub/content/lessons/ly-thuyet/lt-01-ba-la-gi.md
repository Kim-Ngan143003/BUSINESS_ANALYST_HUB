---
id: lt-01
title: Business Analyst là ai và làm gì?
type: ly-thuyet
stage: 1
order: 1
topic: Nền tảng nghề BA
level: Cơ bản
duration: 35 phút
tools: []
sources: [BABOK, Scrum]
tags: [vai trò BA, stakeholder, BA vs PO]
summary: Định nghĩa phân tích nghiệp vụ theo BABOK, những ai làm phân tích nghiệp vụ, các bên liên quan BA làm việc cùng và cách phân biệt BA với PO, PM.
---

## Mục tiêu bài học

Sau bài này bạn sẽ:

- Giải thích được phân tích nghiệp vụ (business analysis) là gì bằng lời của chính mình.
- Kể tên các nhóm bên liên quan mà BA thường làm việc cùng.
- Phân biệt được BA với Product Owner (PO) và Project Manager (PM).

## Phân tích nghiệp vụ là gì?

BABOK định nghĩa phân tích nghiệp vụ là hoạt động giúp tổ chức **tạo ra thay đổi**: xác định tổ chức đang cần gì, rồi đề xuất giải pháp mang lại giá trị cho các bên liên quan [[BABOK]].

Ba ý cần giữ lại từ định nghĩa này:

1. **Thay đổi** là trung tâm. Một dự án phần mềm, một quy trình mới hay một sản phẩm mới đều là thay đổi.
2. **Nhu cầu** đi trước giải pháp. BA không bắt đầu bằng câu "làm màn hình gì" mà bằng câu "vấn đề hay cơ hội ở đây là gì".
3. **Giá trị** là thước đo. Giải pháp đúng là giải pháp tạo ra giá trị cho người dùng, khách hàng và tổ chức, không phải giải pháp có nhiều tính năng nhất.

> [!NOTE]
> BABOK dùng chữ "business analyst" cho **bất kỳ ai làm công việc phân tích nghiệp vụ**, dù chức danh là gì. Một PO, một chuyên viên quy trình hay một kỹ sư hệ thống đều có thể đang làm phân tích nghiệp vụ [[BABOK]].

## BA làm những việc gì?

Theo BABOK, công việc của BA trải dài từ trước khi có dự án đến sau khi giải pháp đã chạy [[BABOK]]. Tóm gọn lại thành sáu nhóm việc, mỗi nhóm tương ứng một vùng kiến thức (bài sau sẽ học kỹ):

| Nhóm việc | Câu hỏi BA trả lời | Ví dụ trong ngân hàng |
|---|---|---|
| Lập kế hoạch phân tích | Làm phân tích theo cách nào, với ai, lưu tài liệu ở đâu? | Lên kế hoạch khảo sát 3 phòng ban cho dự án mở tài khoản online |
| Thu thập và cộng tác | Các bên liên quan thực sự cần gì? | Phỏng vấn giao dịch viên về lỗi hay gặp khi mở tài khoản tại quầy |
| Quản lý vòng đời yêu cầu | Yêu cầu nào được duyệt, thay đổi ra sao, truy vết thế nào? | Ghi nhận yêu cầu đổi hạn mức giao dịch sau khi khối pháp chế góp ý |
| Phân tích chiến lược | Hiện trạng là gì, đích đến là gì, đi bằng đường nào? | So sánh quy trình mở tài khoản hiện tại và quy trình eKYC mong muốn |
| Phân tích yêu cầu, định nghĩa thiết kế | Yêu cầu cụ thể là gì, mô hình hóa ra sao? | Vẽ BPMN, viết user story, đặc tả use case |
| Đánh giá giải pháp | Giải pháp đã chạy có tạo ra giá trị như kỳ vọng không? | Đo tỷ lệ khách bỏ ngang ở bước chụp CCCD sau 3 tháng |

## BA làm việc với ai?

BABOK liệt kê các vai trò bên liên quan thường gặp [[BABOK]]. Bảng dưới diễn giải lại kèm ví dụ:

| Vai trò | Họ là ai | Ví dụ |
|---|---|---|
| Nhà tài trợ (Sponsor) | Người khởi xướng, cấp ngân sách và duyệt kết quả | Giám đốc khối Ngân hàng bán lẻ |
| Chuyên gia nghiệp vụ (Domain SME) | Người hiểu sâu nghiệp vụ | Trưởng nhóm giao dịch viên |
| Người dùng cuối (End user) | Người trực tiếp dùng giải pháp | Khách hàng cá nhân dùng app |
| Khách hàng (Customer) | Người dùng hoặc mua sản phẩm, dịch vụ | Khách mở tài khoản thanh toán |
| Chuyên gia triển khai (Implementation SME) | Người xây dựng giải pháp | Lập trình viên, kiến trúc sư giải pháp |
| Kiểm thử (Tester) | Người kiểm tra giải pháp có đúng yêu cầu không | Nhóm QA, nhóm UAT |
| Vận hành, hỗ trợ (Operational support) | Người vận hành và hỗ trợ sau khi chạy | Trung tâm CSKH, đội vận hành IT |
| Cơ quan quản lý (Regulator) | Người đặt ra quy định phải tuân thủ | Ngân hàng Nhà nước |
| Nhà cung cấp (Supplier) | Bên ngoài cung cấp sản phẩm, dịch vụ | Đối tác cung cấp giải pháp eKYC |
| Quản lý dự án (PM) | Người quản lý phạm vi, tiến độ, nguồn lực | PM của khối CNTT |

## BA, PO và PM khác nhau thế nào?

Scrum Guide 2020 chỉ nói tới ba trách nhiệm trong nhóm Scrum: Product Owner, Scrum Master và Developers. Không có vai trò nào tên "BA" [[Scrum]]. Trong thực tế, BA thường làm việc cạnh PO (giúp làm rõ và tinh chỉnh Product Backlog) hoặc nằm trong nhóm Developers.

| | BA | Product Owner | Project Manager |
|---|---|---|---|
| Trọng tâm | Nhu cầu, yêu cầu, giá trị của thay đổi | Tối đa hóa giá trị sản phẩm, quản lý Product Backlog | Phạm vi, tiến độ, chi phí, rủi ro của dự án |
| Câu hỏi chính | "Làm gì và vì sao?" | "Làm cái gì trước để có giá trị nhất?" | "Làm xong khi nào, tốn bao nhiêu?" |
| Ra quyết định | Đề xuất, phân tích, làm rõ | Quyết định thứ tự backlog | Quyết định về kế hoạch dự án |
| Sản phẩm đầu ra | BRD, SRS, user story, mô hình | Product Goal, backlog đã sắp xếp | Kế hoạch dự án, báo cáo tiến độ |

> [!WARNING]
> Ở nhiều công ty Việt Nam, một người có thể kiêm cả BA và PO. Khi đọc mô tả công việc (JD), hãy nhìn vào **danh sách việc cụ thể** thay vì chỉ nhìn chức danh.

## Tự kiểm tra

- [ ] Tôi giải thích được định nghĩa phân tích nghiệp vụ trong 2 câu, có đủ ba chữ: thay đổi, nhu cầu, giá trị.
- [ ] Tôi kể được ít nhất 6 vai trò bên liên quan và ví dụ cho từng vai trò trong dự án tôi từng làm.
- [ ] Tôi nói được một điểm khác nhau rõ ràng giữa BA và PO.

## Nguồn tham khảo

- IIBA, *A Guide to the Business Analysis Body of Knowledge (BABOK Guide) v3*, Chương 1 (mục 1.2, 1.3) và Chương 2 (mục 2.4 Stakeholders).
- Ken Schwaber, Jeff Sutherland, *The Scrum Guide*, bản tháng 11/2020, phần Scrum Team. Có bản tiếng Việt chính thức tại scrumguides.org.
