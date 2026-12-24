---
id: lt-26
title: "Công cụ quản lý yêu cầu: chức năng cần có, các loại công cụ và cách tổ chức"
type: ly-thuyet
stage: 2
order: 10
topic: Công cụ quản lý yêu cầu
level: Trung cấp
duration: 60 phút
tools: [Jira, Confluence, Excel]
sources: [BABOK, ISO, Tool, —]
tags: [requirements management tool, thuộc tính yêu cầu, Jira, Confluence, Azure DevOps, DOORS, Jama, kho yêu cầu]
summary: Một công cụ quản lý yêu cầu cần làm được những gì, các thuộc tính yêu cầu theo BABOK và ISO/IEC/IEEE 29148, so sánh các nhóm công cụ phổ biến (Jira và Confluence, Azure DevOps, công cụ chuyên dụng, Excel), và cách tổ chức kho yêu cầu để dễ tìm, dễ truy vết.
---

## Mục tiêu bài học

- Biết một công cụ quản lý yêu cầu cần có những chức năng gì.
- Biết mỗi yêu cầu nên mang những thuộc tính nào để quản lý được.
- Phân biệt các nhóm công cụ và biết vì sao ngân hàng dùng công cụ này hay công cụ kia.
- Thiết kế cách tổ chức yêu cầu trên công cụ trước khi bắt tay vào nhập liệu.

## Vì sao cần công cụ?

Một dự án ngân hàng cỡ vừa có thể có vài trăm yêu cầu, nhiều phiên bản tài liệu, hàng chục người review, và yêu cầu thay đổi liên tục. Khi tất cả nằm trong các file Word gửi qua email, sẽ nhanh chóng có câu hỏi: **bản nào là bản mới nhất? Ai đã duyệt? Yêu cầu này đã được làm và kiểm thử chưa?**

BABOK đặt việc quyết định lưu trữ, truy cập và tổ chức thông tin phân tích trong task 3.4 *Plan Business Analysis Information Management* [[BABOK]]. Công cụ chỉ là phương tiện; quan trọng là quy ước tổ chức thống nhất trước khi dùng.

## Chức năng cần có

| Chức năng | Để làm gì | Ví dụ trên Jira và Confluence |
|---|---|---|
| Lưu trữ tập trung | Một nơi duy nhất chứa yêu cầu đúng nhất | Space Confluence của dự án, space Jira |
| Mã định danh duy nhất | Gọi tên chính xác từng yêu cầu | Mã work item EKYC-12 |
| Thuộc tính | Lọc, sắp xếp, báo cáo | Trường Priority, Status, Labels, trường tùy chỉnh |
| Trạng thái và luồng duyệt | Biết yêu cầu đang ở đâu trong vòng đời | Workflow: Nháp → Đang review → Đã duyệt |
| Lịch sử thay đổi | Biết ai sửa gì, khi nào | History của work item, Page history của trang |
| Liên kết, truy vết | Nối yêu cầu với nguồn, thiết kế, kiểm thử | Liên kết work item, macro Jira trong Confluence |
| Cộng tác, review | Góp ý tại chỗ, thông báo cho người liên quan | Bình luận, @nhắc tên, theo dõi |
| Phân quyền | Ai được xem, sửa, duyệt | Quyền space, hạn chế trang |
| Báo cáo, xuất dữ liệu | Theo dõi tiến độ, nộp báo cáo | Bộ lọc, dashboard, xuất CSV, Word, PDF |

BABOK mô tả việc theo dõi các mục (yêu cầu, vấn đề, rủi ro, việc cần làm) cho tới khi được xử lý xong ở kỹ thuật 10.26 *Item Tracking* [[BABOK]].

## Thuộc tính của một yêu cầu

BABOK gợi ý các thuộc tính thường dùng cho yêu cầu [[BABOK]]:

| Thuộc tính | Ý nghĩa | Trên Jira |
|---|---|---|
| Mã tham chiếu | Định danh duy nhất, không đổi | Mã work item (tự sinh) |
| Tác giả | Ai viết | Reporter |
| Độ phức tạp | Khó làm tới mức nào | Story point hoặc trường tùy chỉnh |
| Người sở hữu | Ai chịu trách nhiệm về nội dung | Trường tùy chỉnh "Business owner" |
| Độ ưu tiên | Quan trọng tới mức nào | Priority hoặc trường MoSCoW |
| Rủi ro | Rủi ro nếu không làm hoặc làm sai | Trường tùy chỉnh |
| Nguồn | Ai, văn bản nào đề xuất | Trường "Nguồn yêu cầu", liên kết tới trang BRD |
| Độ ổn định | Có khả năng thay đổi không | Label `chua-on-dinh` |
| Trạng thái | Đang ở đâu trong vòng đời | Status |
| Mức khẩn cấp | Cần gấp tới đâu | Due date, Priority |

ISO/IEC/IEEE 29148 cũng nêu các thuộc tính tương tự cho yêu cầu, như mã định danh, người sở hữu, độ ưu tiên, rủi ro, lý do (rationale), độ khó, loại yêu cầu [[ISO]]. **Lý do** là thuộc tính hay bị bỏ qua nhất nhưng rất có giá trị: sáu tháng sau, không ai nhớ vì sao có quy tắc "tối đa 3 lần thử".

> [!TIP]
> Đừng tạo quá nhiều trường. Mỗi trường thêm vào là một ô người ta phải điền. Chọn 5–8 thuộc tính nhóm thật sự dùng để lọc và báo cáo; còn lại ghi trong phần mô tả.

## Các nhóm công cụ

| Nhóm | Ví dụ | Mạnh | Hạn chế | Hay gặp ở |
|---|---|---|---|---|
| Bộ quản lý công việc + wiki | Jira + Confluence (Atlassian) | Phổ biến, hợp Agile, nhiều ứng dụng bổ sung | Truy vết sâu, phê duyệt chính thức cần cấu hình thêm | Ngân hàng, fintech, công ty phần mềm |
| Nền tảng phát triển trọn bộ | Azure DevOps Boards (Microsoft) | Gắn chặt với mã nguồn, build, kiểm thử | Tài liệu dài vẫn cần wiki hoặc Word | Tổ chức dùng hệ sinh thái Microsoft |
| Công cụ quản lý yêu cầu chuyên dụng | IBM DOORS Next, Jama Connect, Siemens Polarion | Truy vết, baseline, phê duyệt điện tử mạnh | Đắt, khó học | Ngành có quy định chặt: y tế, hàng không, ô tô, một số ngân hàng lớn |
| Bảng tính và văn bản | Excel, Word, SharePoint | Ai cũng biết dùng, chi phí thấp | Dễ lệch phiên bản, khó truy vết, khó cộng tác | Dự án nhỏ, đơn vị chưa có công cụ |

Tên các nhóm loại công việc mặc định khác nhau giữa công cụ, cần biết để không lúng túng khi đổi môi trường [[Tool]]:

| Cấp | Jira | Azure DevOps (quy trình Agile) |
|---|---|---|
| Lớn nhất | Epic | Epic → Feature |
| Yêu cầu | Story | User Story |
| Việc kỹ thuật | Task, Subtask | Task |
| Lỗi | Bug | Bug |

> [!NOTE]
> Năm 2025, Jira Cloud đổi tên "issue" thành **work item** và "project" thành **space** trên giao diện. Tài liệu cũ và nhiều người đi làm vẫn dùng tên cũ; hai cách gọi chỉ cùng một thứ [[Tool]].

## Chia việc giữa Jira và Confluence

Cách phối hợp phổ biến nhất trong các dự án dùng bộ Atlassian [[—]]:

| Để trên Confluence | Để trên Jira |
|---|---|
| Tài liệu dài, ít đổi: BRD, tổng quan, quy trình BPMN | Từng yêu cầu làm được trong một Sprint: story, bug |
| Tài liệu dùng chung: quy tắc nghiệp vụ, từ điển dữ liệu, thông báo lỗi | Trạng thái làm, người làm, Sprint, phiên bản phát hành |
| Biên bản họp, nhật ký quyết định | Liên kết giữa các mục: phụ thuộc, trùng lặp |
| Đặc tả FSD chi tiết | Câu story, acceptance criteria, đường dẫn sang trang đặc tả |

Quy tắc vàng: **một thông tin chỉ có một nơi gốc**, nơi kia chỉ liên kết tới.

## Thiết kế trước khi nhập liệu

Trước khi tạo space, thống nhất với nhóm:

1. **Cấu trúc**: các cấp yêu cầu (Epic → Story), cây trang Confluence.
2. **Quy ước đặt mã và đặt tên**: ví dụ tiêu đề story bắt đầu bằng động từ; mã quy tắc `BRU-<module>-<số>`.
3. **Thuộc tính bắt buộc**: 5–8 trường như ở trên.
4. **Luồng trạng thái**: các bước từ nháp tới hoàn thành, ai được chuyển bước nào.
5. **Quy ước liên kết**: story liên kết với trang đặc tả nào, ca kiểm thử nào.
6. **Quyền**: ai xem, ai sửa, ai duyệt.
7. **Báo cáo cần có**: để thiết kế bộ lọc và dashboard ngay từ đầu.

Ghi các quy ước này thành một trang "Hướng dẫn sử dụng space" để người mới vào dự án đọc trước.

## Bài tập

- [ ] Chọn 6 thuộc tính bạn sẽ dùng cho yêu cầu trong dự án eKYC, giải thích vì sao chọn và vì sao bỏ các thuộc tính còn lại.
- [ ] Viết trang "Hướng dẫn sử dụng space" theo 7 mục ở trên cho dự án đó.
- [ ] So sánh Jira với Excel cho một dự án 300 yêu cầu: liệt kê 3 rủi ro khi dùng Excel và cách giảm thiểu nếu buộc phải dùng.

## Nguồn tham khảo

- IIBA, *BABOK Guide v3*, task 3.4 (Plan Business Analysis Information Management), 5.1 (Trace Requirements), 5.2 (Maintain Requirements); kỹ thuật 10.26 (Item Tracking); mục 9.6 (Tools and Technology).
- ISO/IEC/IEEE 29148:2018, mục 5.2 (đặc tính và thuộc tính của yêu cầu).
- Atlassian Support: tài liệu Jira Cloud và Confluence Cloud, support.atlassian.com.
- Microsoft Learn: "Default processes and process templates", tài liệu Azure Boards, learn.microsoft.com/azure/devops/boards.
