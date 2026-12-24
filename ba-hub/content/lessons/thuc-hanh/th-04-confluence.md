---
id: th-04
title: "Confluence: viết trang yêu cầu sản phẩm và liên kết với Jira"
type: thuc-hanh
stage: 1
order: 4
topic: Công cụ quản lý yêu cầu
level: Cơ bản
duration: 60 phút
tools: [Confluence, Jira]
sources: [Tool, ISO]
tags: [Confluence, product requirements, template, Jira, tài liệu]
summary: Tạo space, dùng mẫu Product Requirements có sẵn của Confluence, điền mục tiêu, giả định, bảng yêu cầu, chèn sơ đồ và liên kết story Jira; tổ chức cây trang cho tài liệu BA.
---

## Bạn sẽ làm gì?

Viết **trang yêu cầu** cho tính năng *Xác thực OTP* trên Confluence bằng mẫu có sẵn, liên kết với story trên Jira (bài trước), và dựng cây trang cho toàn bộ tài liệu của dự án.

## Bước 1. Tạo space

1. Từ trang Atlassian của bạn, mở **Confluence** (cùng tài khoản với Jira; gói Free).
2. Chọn **Create space** → đặt tên **eKYC Onboarding**, key **EKYC**.
3. Space là "ngôi nhà" chứa mọi trang tài liệu của một dự án hoặc một nhóm.

## Bước 2. Dựng cây trang

Tạo trước các trang trống theo cấu trúc dưới. Cấu trúc này bám theo các tài liệu đã học (BRD, SRS) nên dễ tìm [[ISO]]:

```text
eKYC Onboarding (trang chủ space)
├── 01. Tổng quan dự án
│   ├── Thuật ngữ
│   └── Bên liên quan và RACI
├── 02. Yêu cầu kinh doanh (BRD)
├── 03. Quy trình
│   ├── AS-IS mở tài khoản tại quầy
│   └── TO-BE mở tài khoản eKYC
├── 04. Yêu cầu sản phẩm
│   ├── Xác thực OTP
│   ├── Đọc chip CCCD
│   └── Đối chiếu khuôn mặt
├── 05. Yêu cầu phi chức năng
├── 06. Biên bản làm việc
└── 07. Câu hỏi mở và quyết định
```

Để tạo trang con: di chuột lên một trang ở thanh bên trái, chọn dấu **+** cạnh tên trang.

## Bước 3. Dùng mẫu Product Requirements

Confluence có sẵn mẫu **Product Requirements** để xác định, khoanh phạm vi và theo dõi yêu cầu của một tính năng [[Tool]].

1. Mở trang **04. Yêu cầu sản phẩm**, chọn **+** để tạo trang con.
2. Trong khung chọn mẫu (template), tìm **Product requirements** → chọn mẫu.
3. Đặt tiêu đề trang: **Xác thực OTP**.

Mẫu tạo sẵn các phần dưới đây (tên mục có thể khác chút tùy phiên bản). Điền như sau:

| Phần trong mẫu | Điền gì |
|---|---|
| Bảng thông tin đầu trang (Target release, Epic, Document status, Document owner, Designer, Developers, QA) | Bản phát hành 1.0; Epic EKYC-1; Draft; tên bạn; tên người thiết kế, dev, QA |
| Objective (mục tiêu) | Xác minh số điện thoại thuộc về người đang mở tài khoản, giảm hồ sơ giả mạo |
| Success metrics (chỉ số thành công) | Tỷ lệ OTP xác thực thành công ở lần nhập đầu ≥ 90% |
| Assumptions (giả định) | Nhà mạng gửi SMS trong 10 giây với 99% tin nhắn |
| Requirements (bảng yêu cầu) | Mỗi dòng một yêu cầu: mã, user story, mức quan trọng, liên kết Jira, ghi chú |
| User interaction and design | Chèn wireframe màn hình nhập OTP |
| Questions (câu hỏi) | Có cho gửi OTP qua kênh khác ngoài SMS không? |
| Not doing (ngoài phạm vi) | Không hỗ trợ số điện thoại nước ngoài |

> [!TIP]
> Phần chữ hướng dẫn màu xám trong mẫu sẽ tự biến mất khi bạn gõ. Đừng xóa bảng thông tin đầu trang: Confluence dùng nó để tạo trang tổng hợp liệt kê mọi trang yêu cầu trong space [[Tool]].

## Bước 4. Liên kết với Jira

1. Trong bảng Requirements, ở cột liên kết, dán đường dẫn của story **EKYC-3** trên Jira. Confluence sẽ hiển thị thành thẻ có trạng thái của story.
2. Hoặc gõ `/jira` trong trang để chèn một hoặc nhiều work item Jira.
3. Ngược lại, mở story EKYC-3 trên Jira: phần liên kết sẽ hiện trang Confluence vừa tạo.

Nhờ liên kết hai chiều, người đọc trang yêu cầu biết tiến độ làm, còn đội phát triển mở story là thấy tài liệu chi tiết.

## Bước 5. Chèn sơ đồ và bảng

- **Chèn ảnh PNG** xuất từ draw.io: kéo thả vào trang.
- Nếu tổ chức cài ứng dụng draw.io cho Confluence, gõ `/draw.io` để vẽ ngay trong trang.
- Gõ `/table` để chèn bảng; `/status` để chèn nhãn trạng thái (Draft, In review, Approved).

## Bước 6. Mời góp ý và chốt

1. Bấm **Publish** để đăng trang.
2. Bôi đen một câu → **Comment** để góp ý tại chỗ; gõ `@tên` để gọi người cần xem.
3. Khi các bên đồng ý, đổi Document status thành **Approved** và ghi ngày duyệt vào trang *07. Câu hỏi mở và quyết định*.
4. Xem lịch sử phiên bản ở menu **•••** → **Page history**.

## Bài tập

- [ ] Dựng đủ cây trang như bước 2.
- [ ] Hoàn thành trang **Xác thực OTP** theo mẫu, có ít nhất 4 dòng yêu cầu liên kết với Jira.
- [ ] Viết trang **05. Yêu cầu phi chức năng** theo 9 đặc tính ISO/IEC 25010:2023.
- [ ] Chụp màn hình cây trang và trang yêu cầu cho portfolio.

## Nguồn tham khảo

- Atlassian, "Product Requirements Blueprint", confluence.atlassian.com/doc/product-requirements-blueprint-329975392.html.
- Atlassian Support, tài liệu Confluence Cloud, support.atlassian.com/confluence-cloud.
