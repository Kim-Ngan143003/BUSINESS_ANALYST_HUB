---
id: th-03
title: "Jira: tạo dự án Scrum, viết epic và user story, chạy sprint"
type: thuc-hanh
stage: 1
order: 3
topic: Công cụ quản lý yêu cầu
level: Cơ bản
duration: 90 phút
tools: [Jira]
sources: [Tool, Scrum, BABOK]
tags: [Jira, backlog, sprint, epic, story, acceptance criteria]
summary: Từng bước tạo dự án Scrum trên Jira Cloud, nhập epic và user story kèm acceptance criteria, sắp xếp backlog, tạo và bắt đầu sprint, theo dõi trên board.
---

## Bạn sẽ làm gì?

Dựng một backlog thật cho epic **Mở tài khoản thanh toán bằng eKYC** trên Jira Cloud gói miễn phí, rồi chạy thử một sprint 2 tuần. Ôn lý thuyết ở bài [User story và acceptance criteria](#/bai/lt-10).

> [!NOTE]
> Năm 2025 Atlassian đổi một số tên gọi trên giao diện Jira Cloud: **issue** thành **work item**, và ở một số tài khoản **project** hiển thị là **space**. Bài này ghi cả hai tên. Thao tác không đổi [[Tool]].

## Bước 1. Tạo tài khoản và dự án Scrum

1. Vào atlassian.com, chọn Jira, đăng ký gói **Free**.
2. Chọn **Create project** (hoặc **Create space**) → trong thư viện mẫu chọn **Scrum** [[Tool]].
3. Nếu được hỏi kiểu dự án, chọn **Team-managed** (dễ cấu hình cho người mới).
4. Đặt tên **eKYC Onboarding**, key **EKYC** → **Create**.

Bạn sẽ được đưa tới màn hình **Backlog** trống. Đây là Product Backlog của dự án.

## Bước 2. Tạo epic

1. Ở Backlog, mở bảng **Epic** (nút Epic ở thanh lọc phía trên, hoặc dùng **Timeline**).
2. Chọn **+ Create epic**, gõ: *Mở tài khoản thanh toán bằng eKYC*.
3. Tạo thêm epic thứ hai: *Quản lý hồ sơ eKYC bị từ chối*.

## Bước 3. Tạo user story

Ở cuối phần Backlog, chọn **+ Create** (hoặc **+ Create work item / issue**), chọn loại **Story**, gõ tiêu đề rồi Enter [[Tool]]. Tạo 6 story sau:

| Mã gợi ý | Tiêu đề story (ngắn) | Epic |
|---|---|---|
| EKYC-3 | Xác thực số điện thoại bằng OTP | Mở tài khoản |
| EKYC-4 | Đọc chip CCCD qua NFC | Mở tài khoản |
| EKYC-5 | Đối chiếu khuôn mặt với ảnh trong chip | Mở tài khoản |
| EKYC-6 | Khai thông tin bổ sung và đồng ý điều khoản | Mở tài khoản |
| EKYC-7 | Tạo tài khoản trên core banking và gửi SMS | Mở tài khoản |
| EKYC-8 | Hàng chờ duyệt thủ công cho hồ sơ không đạt | Hồ sơ bị từ chối |

Mẹo: tiêu đề story trên Jira nên ngắn để dễ quét. Câu đầy đủ "Là… tôi muốn… để…" viết ở phần mô tả.

## Bước 4. Viết chi tiết một story

Bấm vào EKYC-3 để mở chi tiết, điền:

**Description** (mô tả):

```text
Là khách hàng cá nhân,
tôi muốn xác thực số điện thoại bằng mã OTP,
để ngân hàng chắc chắn số điện thoại là của tôi.

Tiêu chí chấp nhận:
1. OTP gồm 6 chữ số, hiệu lực 120 giây.
2. Gửi lại OTP sau 60 giây, tối đa 3 lần mỗi phiên.
3. Nhập sai 5 lần: khóa phiên 30 phút, hiển thị thông báo MSG-OTP-05.
4. SMS không chứa họ tên đầy đủ của khách.

Tham chiếu: BRD mục 8 (BR-01), SRS FR-OTP-01..04
```

**Các trường khác**:

- **Parent / Epic**: *Mở tài khoản thanh toán bằng eKYC*.
- **Story point estimate**: để trống, đội phát triển sẽ ước lượng trong buổi refinement.
- **Labels**: `ekyc`, `mobile`.
- **Attachment**: kéo ảnh wireframe màn hình OTP vào (sẽ làm ở bài Balsamiq/Figma).

> [!TIP]
> Nếu nhóm dùng Gherkin, dán kịch bản Given–When–Then vào phần mô tả trong khối code để giữ định dạng.

## Bước 5. Sắp xếp backlog

- Kéo thả các story để sắp theo độ ưu tiên: việc trên cùng là việc làm trước [[Tool]].
- Với story còn thiếu thông tin, thêm label `can-lam-ro` để nhóm biết cần đưa vào buổi refinement.

Theo Scrum Guide, sắp xếp Product Backlog là trách nhiệm của Product Owner; BA thường hỗ trợ bằng cách làm rõ nội dung và nêu phụ thuộc giữa các mục [[Scrum]].

## Bước 6. Tạo và bắt đầu sprint

1. Ở đầu Backlog, chọn **Create sprint** [[Tool]].
2. Kéo EKYC-3, 4, 5 vào sprint vừa tạo. Phần này là Sprint Backlog.
3. Chọn **Start sprint**, đặt thời lượng **2 weeks**, ghi **Sprint goal**: *Khách xác thực được SĐT và CCCD trên app (bản thử nội bộ)*.
4. Chuyển sang tab **Board**: các thẻ nằm ở cột **To Do**.

## Bước 7. Theo dõi trên board

- Kéo thẻ sang **In Progress** khi bắt đầu làm, sang **Done** khi đạt Definition of Done.
- Mở **Reports** (nếu gói của bạn có) để xem burndown chart.
- Khi hết sprint, chọn **Complete sprint**; story chưa xong sẽ được hỏi chuyển về backlog hay sang sprint sau.

## Bài tập

- [ ] Hoàn thành bước 1–6 với đủ 6 story; story nào cũng có mô tả đủ 3 vế và ít nhất 3 tiêu chí chấp nhận.
- [ ] Viết 2 story cho epic *Quản lý hồ sơ eKYC bị từ chối*.
- [ ] Chụp màn hình Backlog và Board để đưa vào portfolio.
- [ ] Thử dùng bộ lọc JQL: `project = EKYC AND labels = can-lam-ro` để tìm story cần làm rõ.

## Nguồn tham khảo

- Atlassian, "Learn scrum with Jira", atlassian.com/agile/tutorials/how-to-do-scrum-with-jira.
- Atlassian Support, "Use your scrum backlog", support.atlassian.com/jira-software-cloud.
- Atlassian, "How to create and use sprints in Jira", atlassian.com/agile/tutorials/sprints.
- *The Scrum Guide* (2020), phần Product Backlog.
