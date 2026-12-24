---
id: lt-10
title: User story và acceptance criteria
type: ly-thuyet
stage: 1
order: 10
topic: Viết yêu cầu
level: Cơ bản
duration: 50 phút
tools: [Jira]
sources: [BABOK, Scrum, —]
tags: [user story, acceptance criteria, INVEST, Gherkin, 3C, epic]
summary: Cấu trúc một user story, mô hình 3C, tiêu chí INVEST, cách viết acceptance criteria dạng danh sách và dạng Given–When–Then, và cách chia nhỏ story.
---

## Mục tiêu bài học

- Viết một user story đúng cấu trúc và có giá trị cho người dùng.
- Kiểm tra story bằng INVEST.
- Viết acceptance criteria rõ ràng, kiểm được.
- Chia một epic lớn thành các story nhỏ.

## User story là gì?

User story là một mô tả ngắn về một nhu cầu, viết từ góc nhìn của người được hưởng lợi. BABOK trình bày user story như một kỹ thuật (10.48) dùng để ghi nhận nhu cầu và làm cơ sở cho trao đổi tiếp [[BABOK]]. Scrum Guide không bắt buộc dùng user story, nhưng đây là cách phổ biến nhất để viết các mục trong Product Backlog [[Scrum]].

Mẫu câu thông dụng [[—]]:

> **Là** [vai trò], **tôi muốn** [việc muốn làm] **để** [lợi ích].

> [!EXAMPLE]
> **Là** khách hàng cá nhân, **tôi muốn** mở tài khoản thanh toán ngay trên điện thoại **để** không phải xin nghỉ làm ra quầy.

> [!SOURCE]
> Mẫu câu này bắt nguồn từ một nhóm phát triển ở công ty Connextra (Anh) khoảng năm 2001 và được Mike Cohn phổ biến qua cuốn *User Stories Applied* (2004) [[—]].

## Mô hình 3C

Ron Jeffries mô tả một user story có ba phần [[—]]:

1. **Card (thẻ)**: câu story ngắn gọn, đủ để nhắc mọi người về nhu cầu.
2. **Conversation (trao đổi)**: các cuộc nói chuyện giữa PO, BA, đội phát triển để làm rõ chi tiết.
3. **Confirmation (xác nhận)**: acceptance criteria để biết khi nào story được coi là xong.

Ý quan trọng: **thẻ story không thay thế trao đổi**. BA vẫn phải ngồi với đội để làm rõ.

## Kiểm tra bằng INVEST

INVEST do Bill Wake đề xuất năm 2003 [[—]]:

| Chữ | Nghĩa | Câu hỏi kiểm tra |
|---|---|---|
| I – Independent | Độc lập | Story này làm riêng được không, hay phải chờ story khác? |
| N – Negotiable | Thương lượng được | Chi tiết còn mở để trao đổi, chưa khóa cứng giải pháp? |
| V – Valuable | Có giá trị | Người dùng hoặc tổ chức nhận được gì? |
| E – Estimable | Ước lượng được | Đội có đủ thông tin để ước lượng không? |
| S – Small | Nhỏ | Làm xong trong một Sprint được không? |
| T – Testable | Kiểm thử được | Có acceptance criteria rõ ràng không? |

## Viết acceptance criteria

Acceptance criteria (tiêu chí chấp nhận) là các điều kiện story phải thỏa để được bên liên quan chấp nhận. BABOK mô tả trong kỹ thuật 10.1 [[BABOK]]. Có hai cách viết phổ biến.

### Cách 1: danh sách quy tắc

Story: *Là khách hàng, tôi muốn nhận OTP qua SMS để xác thực số điện thoại khi mở tài khoản.*

- OTP gồm 6 chữ số, hiệu lực 120 giây.
- Khách được yêu cầu gửi lại OTP sau 60 giây, tối đa 3 lần trong một phiên.
- Nhập sai OTP 5 lần thì phiên bị khóa 30 phút.
- Nội dung SMS không chứa họ tên đầy đủ của khách.

### Cách 2: Given – When – Then

Cú pháp này thuộc ngôn ngữ Gherkin của công cụ Cucumber, gắn với phương pháp BDD [[—]]. Mỗi kịch bản là một tình huống cụ thể:

```gherkin
Tình huống: Nhập đúng OTP trong thời hạn
  Cho trước khách đã nhận OTP "482913" lúc 10:00:00
  Khi khách nhập "482913" lúc 10:01:30
  Thì hệ thống xác thực thành công số điện thoại
  Và chuyển sang bước chụp CCCD

Tình huống: Nhập OTP đã hết hạn
  Cho trước khách đã nhận OTP lúc 10:00:00
  Khi khách nhập đúng OTP lúc 10:02:01
  Thì hệ thống báo "Mã OTP đã hết hạn"
  Và hiển thị nút "Gửi lại mã"
```

> [!TIP]
> Viết cả **tình huống không mong muốn** (sai, hết hạn, mất mạng, hủy giữa chừng). Đội phát triển và kiểm thử thường phát hiện lỗi ở chính những chỗ này.

## Epic, story và task

- **Epic**: một nhu cầu lớn, cần nhiều Sprint. Ví dụ: *Mở tài khoản thanh toán bằng eKYC*.
- **Story**: một phần của epic, làm xong trong một Sprint. Ví dụ: *Đọc chip CCCD qua NFC*.
- **Task / sub-task**: việc kỹ thuật để làm story. Ví dụ: *Tích hợp thư viện đọc NFC trên Android*.

Vài cách chia epic thành story thường dùng [[—]]:

| Cách chia | Ví dụ với epic eKYC |
|---|---|
| Theo bước của quy trình | Xác thực SĐT → Đọc CCCD → Đối chiếu khuôn mặt → Khai thông tin → Tạo tài khoản |
| Theo luồng chính / luồng lỗi | Đọc chip thành công / Chip lỗi / Điện thoại không có NFC |
| Theo quy tắc nghiệp vụ | Khách đủ 18 tuổi / Khách đã có tài khoản |
| Theo nền tảng | Android trước, iOS sau |

## Lỗi hay gặp

- Story viết theo góc nhìn hệ thống: "Là hệ thống, tôi muốn gọi API…" (đó là task kỹ thuật).
- Thiếu vế "để…", không rõ giá trị.
- Acceptance criteria mô tả giao diện thay vì hành vi ("nút màu xanh").
- Story quá to, không làm xong trong một Sprint.

## Bài tập

- [ ] Viết epic "Đặt lịch khám online" và chia thành ít nhất 6 story.
- [ ] Viết acceptance criteria dạng Given–When–Then cho 2 story, mỗi story ít nhất 1 tình huống thành công và 2 tình huống lỗi.
- [ ] Chấm 6 story theo INVEST và sửa những story chưa đạt.

## Nguồn tham khảo

- IIBA, *BABOK Guide v3*, kỹ thuật 10.48 (User Stories), 10.1 (Acceptance and Evaluation Criteria), 10.2 (Backlog Management).
- Mike Cohn, *User Stories Applied: For Agile Software Development*, Addison-Wesley, 2004.
- Ron Jeffries, "Essential XP: Card, Conversation, Confirmation", 2001.
- Bill Wake, "INVEST in Good Stories, and SMART Tasks", 2003.
- Tài liệu cú pháp Gherkin: cucumber.io/docs/gherkin.
