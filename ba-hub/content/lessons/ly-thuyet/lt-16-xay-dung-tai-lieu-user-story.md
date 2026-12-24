---
id: lt-16
title: "Xây dựng tài liệu User Story: story map, backlog và story chi tiết"
type: ly-thuyet
stage: 1
order: 16
topic: Cấu trúc tài liệu
level: Cơ bản
duration: 75 phút
tools: [Jira, Confluence]
sources: [Scrum, BABOK, —]
tags: [user story, story map, epic, backlog, Definition of Ready, tách story, tài liệu Agile]
summary: Tài liệu yêu cầu trong dự án Agile gồm những gì, cách dựng story map theo Jeff Patton, mẫu story chi tiết đủ trường, Definition of Ready và Definition of Done, các cách tách story lớn và một bộ tài liệu mẫu cho epic chuyển tiền.
---

## Mục tiêu bài học

- Biết "tài liệu user story" trong dự án Agile gồm những phần nào và nằm ở đâu.
- Dựng story map để nhìn toàn cảnh trước khi viết từng story.
- Viết một story chi tiết đủ để đội phát triển nhận làm.
- Tách một story quá lớn thành các story nhỏ vẫn có giá trị.

Bài này đi tiếp từ bài [User story và acceptance criteria](#/bai/lt-10).

## Tài liệu user story không phải một file

Trong dự án Agile, yêu cầu thường không nằm trong một file Word dày. Chúng nằm ở nhiều nơi liên kết với nhau. Scrum Guide gọi nơi chứa mọi việc cần làm cho sản phẩm là **Product Backlog**, kèm cam kết là **Product Goal** [[Scrum]]. BABOK mô tả việc quản lý danh sách này ở kỹ thuật 10.2 *Backlog Management* [[BABOK]].

| Thành phần | Nội dung | Nơi thường đặt |
|---|---|---|
| Trang tổng quan sản phẩm | Product Goal, người dùng mục tiêu, phạm vi, chỉ số thành công | Confluence |
| Story map | Bức tranh toàn cảnh hành trình người dùng và các lát phát hành | Confluence, bảng trắng, công cụ story map |
| Epic | Nhóm nhu cầu lớn, kèm mô tả và tiêu chí hoàn thành của epic | Jira (loại Epic) + trang Confluence |
| User story | Từng nhu cầu nhỏ, đủ chi tiết để làm trong một Sprint | Jira (loại Story) |
| Tài liệu dùng chung | Quy tắc nghiệp vụ, từ điển dữ liệu, thông báo lỗi, yêu cầu phi chức năng | Confluence, liên kết từ story |

> [!TIP]
> Quy tắc vàng: **story không chép lại thứ đã có ở tài liệu dùng chung**, chỉ liên kết tới. Một quy tắc hạn mức mà nằm trong 12 story thì đổi một lần phải sửa 12 chỗ.

## Bước 1: Dựng story map

Story map do Jeff Patton phổ biến, mô tả đầy đủ trong cuốn *User Story Mapping* (O'Reilly, 2014) [[—]]. Thay vì một danh sách dài từ trên xuống dưới, story map xếp story theo hai chiều:

- **Chiều ngang (backbone)**: các **hoạt động** lớn của người dùng, xếp theo thứ tự thời gian trong hành trình.
- **Chiều dọc**: dưới mỗi hoạt động là các **việc** và **story**, cái quan trọng hơn ở trên.
- **Lát cắt ngang (release slice)**: một đường kẻ ngang chia các story thành từng đợt phát hành. Lát đầu tiên là **walking skeleton**: phiên bản mỏng nhất mà người dùng vẫn đi hết được hành trình từ đầu tới cuối. Patton ghi nhận khái niệm này từ Alistair Cockburn.

Ví dụ story map cho epic **Chuyển tiền liên ngân hàng**:

| | Chọn người nhận | Nhập thông tin chuyển | Xác nhận và xác thực | Xem kết quả |
|---|---|---|---|---|
| **Lát 1 – walking skeleton** | Nhập ngân hàng và số TK; truy vấn tên người nhận | Nhập số tiền, nội dung; kiểm tra số dư và hạn mức | Xác nhận, xác thực bằng OTP | Màn hình kết quả, SMS biến động số dư |
| **Lát 2** | Chọn từ danh bạ; lưu người nhận | Gợi ý nội dung mặc định | Xác thực sinh trắc học khi vượt ngưỡng quy định | Lưu và chia sẻ biên lai |
| **Lát 3** | Quét mã QR để lấy số TK | Đặt lịch chuyển tiền | — | Thống kê chi tiêu theo người nhận |

Đọc theo hàng ngang là một đợt phát hành có thể dùng được. Đọc theo cột dọc là các mức độ hoàn thiện của một hoạt động.

> [!NOTE]
> Trong thực tế, lát 2 có ô "xác thực sinh trắc học" có thể phải chuyển lên lát 1 nếu quy định bắt buộc ngay từ đầu. Story map giúp những cuộc thảo luận như vậy diễn ra sớm, khi mọi người cùng nhìn một bức tranh.

## Bước 2: Viết epic

Epic là một nhu cầu lớn cần nhiều Sprint. Một trang epic tốt gồm:

| Mục | Ví dụ |
|---|---|
| Tên | EP-TRF Chuyển tiền liên ngân hàng |
| Vấn đề / cơ hội | 40% khách phải dùng app ngân hàng khác để chuyển liên ngân hàng (giả định) |
| Người dùng | Khách hàng cá nhân dùng Mobile Banking |
| Kết quả mong muốn | 70% giao dịch liên ngân hàng của khách thực hiện trên app trong 6 tháng |
| Trong phạm vi | Chuyển tới số tài khoản; nhận kết quả ngay |
| Ngoài phạm vi | Chuyển tới số thẻ; chuyển ngoại tệ |
| Tài liệu liên quan | Story map, BRD mục BR-04, quy tắc BRU-TRF-01..04 |

## Bước 3: Viết story chi tiết

Một story đủ để đội nhận làm nên có các trường sau. Câu story theo mẫu "Là… tôi muốn… để…" [[—]]; tiêu chí chấp nhận theo kỹ thuật 10.1 của BABOK [[BABOK]].

```text
TRF-12  Kiểm tra hạn mức trước khi xác nhận chuyển tiền
Epic: EP-TRF        Lát: 1        Ưu tiên: Cao        Ước lượng: (đội điền)

CÂU STORY
Là khách hàng cá nhân,
tôi muốn được báo ngay khi số tiền vượt số dư hoặc hạn mức còn lại,
để không phải đi tới bước xác thực rồi mới biết giao dịch không thực hiện được.

BỐI CẢNH
Hiện 8% lượt chuyển tiền thất bại ở bước cuối do vượt hạn mức (giả định).

TIÊU CHÍ CHẤP NHẬN
Tình huống 1: Số tiền hợp lệ
  Cho trước khách có số dư khả dụng 5.000.000 và hạn mức còn lại 20.000.000
  Khi khách nhập 3.000.000 và bấm Tiếp tục
  Thì hệ thống hiển thị màn hình xác nhận kèm phí

Tình huống 2: Vượt số dư
  Cho trước số dư khả dụng 5.000.000
  Khi khách nhập 6.000.000
  Thì hệ thống hiển thị MSG-TRF-06 kèm số dư khả dụng
  Và giữ khách ở màn hình nhập

Tình huống 3: Vượt hạn mức còn lại trong ngày
  Cho trước hạn mức còn lại 2.000.000, số dư 10.000.000
  Khi khách nhập 3.000.000
  Thì hệ thống hiển thị MSG-TRF-07 kèm hạn mức còn lại

Tình huống 4: Dưới mức tối thiểu
  Khi khách nhập 5.000
  Thì hệ thống hiển thị MSG-TRF-08

QUY TẮC LIÊN QUAN:   BRU-TRF-01, BRU-TRF-02
THIẾT KẾ:            SCR-TRF-02-01 (link Figma)
PHI CHỨC NĂNG:       Kiểm tra trả kết quả trong 1 giây cho 95% lượt
PHỤ THUỘC:           API tra cứu hạn mức của core banking (TRF-08)
NGOÀI PHẠM VI:       Đổi hạn mức ngay trong luồng chuyển tiền
CÂU HỎI MỞ:          Phí có tính vào hạn mức không? → Chờ Khối Bán lẻ, hạn 30/12
```

> [!WARNING]
> Story không phải chỗ để viết lại toàn bộ đặc tả màn hình. Phần trường dữ liệu, độ dài, mã thông báo nằm ở tài liệu dùng chung hoặc FSD (bài [Xây dựng tài liệu FSD](#/bai/lt-14)); story chỉ liên kết tới.

## Bước 4: Definition of Ready và Definition of Done

**Definition of Done** (DoD) là cam kết chính thức của Increment trong Scrum: mô tả trạng thái mà phần việc phải đạt mới được coi là xong [[Scrum]].

**Definition of Ready** (DoR) **không có** trong Scrum Guide. Scrum Guide chỉ nói các mục backlog mà nhóm có thể làm xong trong một Sprint thì được coi là sẵn sàng để chọn ở Sprint Planning, và việc tinh chỉnh backlog giúp đạt tới mức đó [[Scrum]]. Nhiều nhóm tự đặt DoR dạng danh sách kiểm tra [[—]]. Một DoR mẫu cho BA:

- [ ] Câu story đủ ba vế; người dùng và giá trị rõ ràng.
- [ ] Có ít nhất một tình huống thành công và các tình huống lỗi chính.
- [ ] Quy tắc nghiệp vụ liên quan đã được nghiệp vụ xác nhận.
- [ ] Có wireframe hoặc thiết kế nếu story có giao diện.
- [ ] Phụ thuộc đã được nêu và có hướng xử lý.
- [ ] Đội đã ước lượng; story làm xong được trong một Sprint.
- [ ] Không còn câu hỏi mở chặn việc làm.

> [!TIP]
> Dùng DoR như danh sách nhắc việc, đừng biến nó thành cửa ải cứng. Nếu đòi mọi thứ hoàn hảo mới cho vào Sprint, nhóm sẽ quay lại kiểu làm tuần tự.

## Bước 5: Tách story quá lớn

Richard Lawrence đưa ra chín mẫu tách story (2009), đến nay vẫn được dùng rộng rãi [[—]]. Nguyên tắc: tách theo **lát dọc**, mỗi story mới vẫn mang lại giá trị cho người dùng, không tách theo tầng kỹ thuật kiểu "làm giao diện", "làm API".

| Mẫu tách | Ý tưởng | Ví dụ với chuyển tiền |
|---|---|---|
| Các bước quy trình | Mỗi bước hoặc một luồng đơn giản từ đầu tới cuối trước | Chuyển tới số TK trước; lưu danh bạ sau |
| Biến thể quy tắc nghiệp vụ | Mỗi biến thể quy tắc một story | Xác thực OTP; xác thực sinh trắc học khi vượt ngưỡng |
| Công sức lớn | Phần đầu tốn công nhất, các phần sau dễ hơn | Hỗ trợ một ngân hàng nhận trước, mở rộng danh sách sau |
| Đơn giản / phức tạp | Bản đơn giản trước, thêm độ phức tạp sau | Chuyển ngay trước; đặt lịch chuyển sau |
| Biến thể dữ liệu | Mỗi loại dữ liệu một story | Nhập số TK; quét mã QR |
| Cách nhập dữ liệu | Giao diện nhập đơn giản trước | Chọn ngân hàng từ danh sách trước; ô tìm kiếm thông minh sau |
| Hoãn hiệu năng | Chạy đúng trước, chạy nhanh sau | Truy vấn tên người nhận chạy đúng; tối ưu thời gian phản hồi sau |
| Thao tác (CRUD) | Tạo, xem, sửa, xóa tách riêng | Thêm người nhận; sửa tên gợi nhớ; xóa người nhận |
| Tách phần tìm hiểu (spike) | Việc chưa rõ thì tìm hiểu trước trong thời gian giới hạn | Tìm hiểu tài liệu API của hệ thống thanh toán liên ngân hàng |

## Bộ tài liệu mẫu cho epic EP-TRF

| Mã | Story | Lát |
|---|---|---|
| TRF-10 | Chọn ngân hàng và nhập số tài khoản nhận | 1 |
| TRF-11 | Truy vấn và hiển thị tên người nhận | 1 |
| TRF-12 | Kiểm tra hạn mức trước khi xác nhận | 1 |
| TRF-13 | Xác nhận và xác thực giao dịch bằng OTP | 1 |
| TRF-14 | Hiển thị kết quả và gửi thông báo biến động số dư | 1 |
| TRF-15 | Xử lý giao dịch không nhận được phản hồi (chờ đối soát) | 1 |
| TRF-20 | Lưu người nhận vào danh bạ | 2 |
| TRF-21 | Xác thực sinh trắc học khi vượt ngưỡng quy định | 2 |
| TRF-30 | Quét mã QR để lấy số tài khoản | 3 |

Để ý **TRF-15** nằm ở lát 1. Trong ngân hàng, luồng lỗi về tiền không được để sau, kể cả khi đang làm bản mỏng nhất.

## Bài tập

- [ ] Dựng story map cho epic **Đặt lịch khám online** của bệnh viện: ít nhất 4 hoạt động và 3 lát.
- [ ] Viết đầy đủ 2 story của lát 1 theo mẫu chi tiết ở Bước 3.
- [ ] Viết DoR cho nhóm của bạn và giải thích vì sao chọn từng mục.
- [ ] Chọn một story lớn bạn từng gặp, tách theo ít nhất 2 mẫu khác nhau và so sánh kết quả.

## Nguồn tham khảo

- Ken Schwaber, Jeff Sutherland, *The Scrum Guide* (2020), các phần Product Backlog, Product Backlog Refinement, Increment và Definition of Done.
- Jeff Patton, *User Story Mapping: Discover the Whole Story, Build the Right Product*, O'Reilly, 2014.
- Richard Lawrence, "Patterns for Splitting User Stories", 2009; Humanizing Work, *The Humanizing Work Guide to Splitting User Stories*.
- IIBA, *BABOK Guide v3*, kỹ thuật 10.1 (Acceptance and Evaluation Criteria), 10.2 (Backlog Management), 10.48 (User Stories).
