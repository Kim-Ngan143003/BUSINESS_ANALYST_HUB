---
id: th-10
title: "Jira cho BA nâng cao: trường tùy chỉnh, workflow duyệt yêu cầu, liên kết, JQL, dashboard"
type: thuc-hanh
stage: 2
order: 1
topic: Công cụ quản lý yêu cầu
level: Trung cấp
duration: 120 phút
tools: [Jira]
sources: [Tool, BABOK]
tags: [Jira, custom field, workflow, status, liên kết, JQL, filter, dashboard, release]
summary: Cấu hình một space Jira để quản lý yêu cầu thay vì chỉ theo dõi việc: thêm trường thuộc tính yêu cầu, dựng workflow có bước review và duyệt, dùng liên kết work item, components và releases, viết JQL thường dùng, lưu bộ lọc và dựng dashboard theo dõi yêu cầu.
---

## Bạn sẽ làm gì?

Nâng cấp space **eKYC Onboarding** đã tạo ở bài [Jira nhập môn](#/bai/th-03) để nó quản lý được **vòng đời yêu cầu**: có thuộc tính, có bước review và duyệt, có liên kết, có báo cáo. Bài dùng space loại **team-managed**, loại mà chính quản trị viên space tự cấu hình được [[Tool]].

> [!NOTE]
> Ở công ty, space thường là loại **company-managed** do quản trị Jira cấu hình; bạn có thể không có quyền sửa trường hay workflow. Khi đó, dùng bài này để **biết cần đề xuất cấu hình gì** với quản trị Jira. Tên menu có thể khác đôi chút tùy thời điểm Atlassian cập nhật giao diện.

## Bước 1. Thêm trường thuộc tính yêu cầu

Chọn các thuộc tính đã thống nhất ở bài [Công cụ quản lý yêu cầu](#/bai/lt-26). Với space team-managed [[Tool]]:

1. Ở thanh bên, cạnh tên space, chọn **•••** → **Space settings** → **Work types**.
2. Chọn loại **Story**. Bên phải là danh sách loại trường; kéo thả vào bố cục của Story.
3. Tạo các trường sau:

| Tên trường | Loại trường | Giá trị |
|---|---|---|
| Ưu tiên MoSCoW | Dropdown | Must, Should, Could, Won't |
| Nguồn yêu cầu | Short text | Ví dụ: BRD BR-01, CR-015 |
| Business owner | People | Người nghiệp vụ chịu trách nhiệm |
| Lý do | Paragraph | Vì sao có yêu cầu này |
| Loại yêu cầu | Dropdown | Chức năng, Phi chức năng, Quy tắc nghiệp vụ, Chuyển đổi |

4. Bấm **Save changes**.

Cách nhanh hơn: mở một work item, ở phần **Details** chọn biểu tượng chỉnh trường → **Create field** [[Tool]].

> [!TIP]
> Mỗi space team-managed có giới hạn số trường tùy chỉnh (hiện là 50). Trường tạo trong space team-managed chỉ dùng được trong space đó [[Tool]].

## Bước 2. Dựng workflow duyệt yêu cầu

Workflow mặc định chỉ có To Do → In Progress → Done, chưa thể hiện được việc review và duyệt yêu cầu. Thêm trạng thái cho Story [[Tool]]:

1. **Space settings → Work types → Story → Edit workflow**.
2. Thêm các trạng thái và đặt **nhóm trạng thái** (To do / In progress / Done) cho đúng:

| Trạng thái | Nhóm | Nghĩa |
|---|---|---|
| Nháp | To do | BA đang viết |
| Đang review | In progress | Nghiệp vụ, dev, QA đang góp ý |
| Sẵn sàng làm | To do | Đã duyệt, đạt Definition of Ready |
| Đang làm | In progress | Đội phát triển đang làm |
| Đang kiểm thử | In progress | QA hoặc UAT |
| Hoàn thành | Done | Đạt Definition of Done |

3. Nối các chuyển trạng thái: Nháp → Đang review; Đang review → Nháp (cần sửa); Đang review → Sẵn sàng làm; Sẵn sàng làm → Đang làm → Đang kiểm thử → Hoàn thành; Đang kiểm thử → Đang làm (lỗi).
4. Lưu workflow. Vào **Space settings → Board** (hoặc trực tiếp trên Board) để sắp các cột tương ứng.

```mermaid
stateDiagram-v2
  state "Nháp" as N
  state "Đang review" as R
  state "Sẵn sàng làm" as S
  state "Đang làm" as L
  state "Đang kiểm thử" as K
  state "Hoàn thành" as H
  [*] --> N
  N --> R
  R --> N: Cần sửa
  R --> S: Được duyệt
  S --> L
  L --> K
  K --> L: Có lỗi
  K --> H
  H --> [*]
```

Workflow này bám theo vòng đời yêu cầu ở bài [Quản lý vòng đời yêu cầu](#/bai/lt-24) [[BABOK]].

## Bước 3. Components, labels và releases

| Công cụ | Dùng cho | Ví dụ |
|---|---|---|
| Components | Chia theo module hoặc phân hệ, mỗi component có người phụ trách | `OTP`, `Doc-CCCD`, `Doi-chieu-khuon-mat`, `Core-integration` |
| Labels | Gắn nhãn tự do để lọc nhanh | `can-lam-ro`, `tuan-thu`, `chua-on-dinh` |
| Releases (Fix version) | Gom yêu cầu theo đợt phát hành | `eKYC 1.0`, `eKYC 1.1` |

Với space team-managed, các tính năng như Releases bật trong **Space settings → Features** nếu chưa thấy trên thanh bên [[Tool]].

> [!WARNING]
> Labels gõ tự do nên rất dễ thành "rừng nhãn" (`tuanthu`, `tuan-thu`, `TuanThu`). Ghi danh sách nhãn được phép vào trang hướng dẫn sử dụng space.

## Bước 4. Liên kết work item

Mở một story → **Link work item** (biểu tượng liên kết) → chọn loại liên kết và work item đích. Các loại liên kết mặc định thường có [[Tool]]:

| Loại liên kết | Dùng khi | Ví dụ |
|---|---|---|
| relates to | Liên quan chung | EKYC-12 relates to EKYC-15 |
| blocks / is blocked by | Phụ thuộc: cái này phải xong trước | Story "Đối chiếu khuôn mặt" **is blocked by** task "Tích hợp API eKYC" |
| duplicates / is duplicated by | Hai yêu cầu trùng nhau | Gộp và đóng một cái |
| clones / is cloned by | Tạo bản sao để làm biến thể | Story iOS clone từ story Android |

Ngoài liên kết giữa các work item, dán **đường dẫn trang Confluence** (đặc tả, quy tắc) vào story để có truy vết hai chiều (bài [Confluence nhập môn](#/bai/th-04)).

## Bước 5. JQL cho BA

JQL (Jira Query Language) là cách lọc work item bằng câu truy vấn. Vào **Filters → View all work items**, chuyển sang chế độ **JQL** [[Tool]].

| Mục đích | JQL |
|---|---|
| Story chưa xong của space | `project = EKYC AND type = Story AND statusCategory != Done` |
| Story đang chờ review | `project = EKYC AND status = "Đang review"` |
| Story Must của đợt 1.0 | `project = EKYC AND "Ưu tiên MoSCoW" = Must AND fixVersion = "eKYC 1.0"` |
| Story cần làm rõ | `project = EKYC AND labels = can-lam-ro` |
| Story thuộc một epic | `parent = EKYC-1` |
| Mọi mục liên kết với EKYC-12 | `issue in linkedIssues(EKYC-12)` |
| Việc tôi tạo trong 7 ngày qua | `reporter = currentUser() AND created >= -7d` |
| Story vừa xong trong 2 tuần | `project = EKYC AND status CHANGED TO "Hoàn thành" AFTER -14d` |
| Sắp xếp kết quả | thêm `ORDER BY priority DESC, updated DESC` |

> [!TIP]
> Bắt đầu bằng chế độ lọc cơ bản (chọn từ danh sách), rồi chuyển sang JQL để xem Jira đã sinh câu gì. Đây là cách học JQL nhanh nhất.

Lưu bộ lọc: sau khi chạy JQL, chọn **Save filter**, đặt tên rõ ràng (ví dụ *EKYC – Chờ review*), chia sẻ cho nhóm.

## Bước 6. Dashboard theo dõi yêu cầu

1. **Dashboards → Create dashboard**, đặt tên *eKYC – Tình trạng yêu cầu*.
2. Thêm gadget và chọn bộ lọc đã lưu [[Tool]]:

| Gadget | Bộ lọc | Trả lời câu hỏi |
|---|---|---|
| Filter Results | EKYC – Chờ review | Có những story nào đang đợi tôi xử lý góp ý? |
| Pie Chart (theo Status) | Toàn bộ story của space | Yêu cầu đang phân bố ở trạng thái nào? |
| Pie Chart (theo "Ưu tiên MoSCoW") | Story của đợt 1.0 | Đợt này có quá nhiều Must không? |
| Created vs. Resolved Chart | Toàn bộ story | Yêu cầu mới tăng nhanh hơn tốc độ làm xong? (dấu hiệu phạm vi phình to) |

## Bài tập

- [ ] Thêm đủ 5 trường ở Bước 1 và điền cho 6 story đã có.
- [ ] Dựng workflow 6 trạng thái, cho 2 story đi hết vòng từ Nháp tới Hoàn thành.
- [ ] Tạo 3 components, 1 release, gắn các story vào đúng chỗ.
- [ ] Tạo ít nhất 2 liên kết blocks và 1 liên kết relates to.
- [ ] Viết, lưu 4 bộ lọc JQL và dựng dashboard 4 gadget; chụp màn hình cho portfolio.

## Nguồn tham khảo

- Atlassian Support: "Customize work item fields in team-managed spaces", "Create, edit and delete statuses in team-managed spaces", "What are Jira workflows?", "Set up work types in team-managed spaces", "Use advanced search with Jira Query Language (JQL)", "Configure work item linking", "Create and edit dashboards", support.atlassian.com.
- IIBA, *BABOK Guide v3*, Chương 5 (Requirements Life Cycle Management).
