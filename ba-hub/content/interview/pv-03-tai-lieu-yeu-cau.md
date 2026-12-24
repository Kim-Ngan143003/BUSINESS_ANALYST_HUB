---
id: pv-03
title: "Tài liệu yêu cầu: BRD, SRS, FSD, Use case, User story"
topic: Tài liệu
level: Trung cấp
order: 3
summary: Nhóm câu hỏi xuất hiện thẳng trong JD "xây dựng FSD, User Story, Use Case" - phân biệt các loại tài liệu, cấu trúc từng loại, cách viết acceptance criteria, cách đặc tả màn hình và cập nhật tài liệu.
sources: [ISO, BABOK, Scrum, OMG, —]
related: [lt-08, lt-09, lt-10, lt-11, lt-14, lt-15, lt-16, th-09]
---

Với JD ngân hàng có câu "xây dựng tài liệu FSD, User Story, Use Case", bạn gần như chắc chắn sẽ được hỏi nhóm này, nhiều khi kèm yêu cầu **viết thử ngay tại chỗ**. Nên mang theo một bộ tài liệu mẫu tự làm (không dùng tài liệu nội bộ của nơi cũ).

### [Kiến thức] BRD, SRS và FSD khác nhau thế nào?

**Người phỏng vấn muốn biết:** bạn hiểu mỗi tài liệu phục vụ ai và ở tầng nào.

**Ý chính nên nêu**
- BRD: **vì sao** làm, mục tiêu kinh doanh, phạm vi, quy trình; người đọc là lãnh đạo và nghiệp vụ. ISO/IEC/IEEE 29148 gọi tài liệu tương đương là BRS [[ISO]].
- SRS: toàn bộ yêu cầu phần mềm (chức năng, phi chức năng, giao diện, dữ liệu) cho đội kỹ thuật.
- FSD: từng chức năng chạy **chi tiết** ra sao - màn hình, trường, quy tắc, xử lý lỗi. "FSD" là tên thông dụng, không có tiêu chuẩn quốc tế riêng [[—]].
- Mỗi công ty chia tầng khác nhau; vào việc thì xin mẫu đang dùng.

**Trả lời mẫu**

> "Em hiểu BRD trả lời câu 'vì sao và đạt gì', còn FSD trả lời 'từng chức năng chạy thế nào'. Đọc xong FSD, dev phải đủ thông tin để làm và tester phải viết được ca kiểm thử. Tên gọi mỗi nơi một khác, có nơi gộp FRD với FSD, nên em sẽ theo mẫu của ngân hàng và dùng dàn ý SRS trong ISO 29148 để tự kiểm tra không thiếu mục."

**Ôn lại:** [LT-08](#/bai/lt-08), [LT-09](#/bai/lt-09), [LT-14](#/bai/lt-14)

### [Kiến thức] Một FSD của bạn gồm những phần nào?

**Người phỏng vấn muốn biết:** bạn đã thật sự viết FSD chưa.

**Ý chính nên nêu**
- Phần chung: thông tin tài liệu và lịch sử thay đổi, giới thiệu, tổng quan hệ thống, người dùng và phân quyền.
- Mỗi chức năng một khung giống nhau: thông tin chung; người dùng và điều kiện; luồng xử lý (chính, thay thế, lỗi); quy tắc áp dụng; đặc tả màn hình (bảng trường, bảng nút); thông báo; dữ liệu và trạng thái; giao tiếp hệ thống; câu hỏi mở.
- Phần dùng chung: danh mục quy tắc, từ điển dữ liệu, danh mục thông báo, phụ lục, ma trận truy vết.

**Nên tránh:** chỉ kể "mô tả chức năng và màn hình". Người phỏng vấn sẽ hỏi tiếp "còn luồng lỗi để ở đâu?"

**Ôn lại:** [LT-14](#/bai/lt-14), [TH-09](#/bai/th-09)

### [Kiến thức] Bảng đặc tả một trường trên màn hình cần những cột nào?

**Người phỏng vấn muốn biết:** mức chi tiết bạn làm được.

**Ý chính nên nêu**
- Tên trường, loại điều khiển, kiểu và độ dài, bắt buộc hay không, giá trị mặc định, quy tắc kiểm tra, nguồn dữ liệu.
- Kèm bảng nút: điều kiện bật/tắt, hành động.
- Kèm danh mục thông báo: mã, nội dung, thời điểm hiển thị.
- BABOK gọi phần định nghĩa dữ liệu chuẩn là từ điển dữ liệu [[BABOK]].

**Ôn lại:** [LT-14](#/bai/lt-14)

### [Kiến thức] Khi nào bạn dùng use case, khi nào dùng user story?

**Người phỏng vấn muốn biết:** bạn chọn công cụ theo bối cảnh.

**Ý chính nên nêu**
- Use case: đủ luồng chính và mọi nhánh, hợp với chức năng nhiều luồng phức tạp, cần tài liệu đầy đủ.
- User story: ngắn, chi tiết bổ sung qua trao đổi và acceptance criteria, hợp với nhóm Agile làm theo Sprint.
- Dùng chung được: sơ đồ use case để nhìn toàn cảnh, user story cho từng phần đưa vào backlog.

**Trả lời mẫu**

> "Với luồng chuyển tiền liên ngân hàng có nhiều nhánh lỗi như hết thời gian chờ hay cần đối soát, em viết use case để thấy đủ các nhánh. Sau đó em tách thành các story nhỏ đưa vào backlog, mỗi story trỏ về đúng bước trong use case."

**Ôn lại:** [LT-11](#/bai/lt-11), [LT-15](#/bai/lt-15)

### [Kiến thức] «include» và «extend» trong sơ đồ use case khác nhau thế nào?

**Người phỏng vấn muốn biết:** bạn nắm ký hiệu UML chuẩn. Đây là câu kiểm tra kiến thức nhanh.

**Ý chính nên nêu**
- «include»: use case gốc **luôn luôn** dùng use case được gộp; mũi tên từ gốc tới phần được gộp.
- «extend»: use case mở rộng **chỉ chạy khi có điều kiện**; mũi tên từ phần mở rộng **về** use case gốc [[OMG]].
- Ví dụ: Mở tài khoản «include» Xác thực OTP; Xác thực sinh trắc học «extend» Chuyển tiền (khi vượt ngưỡng quy định).

**Ôn lại:** [LT-11](#/bai/lt-11)

### [Kiến thức] Đặc tả use case đầy đủ gồm những gì? Bạn viết luồng mở rộng ra sao?

**Người phỏng vấn muốn biết:** bạn viết use case chuyên nghiệp hay chỉ vẽ sơ đồ.

**Ý chính nên nêu**
- Tác nhân chính và phụ, bên liên quan và quan tâm, tiền điều kiện, kích hoạt, đảm bảo tối thiểu, đảm bảo khi thành công, luồng chính, mở rộng, quy tắc liên quan.
- Luồng chính khoảng 3–9 bước, câu đơn có chủ ngữ, không có chữ "nếu".
- Mở rộng đánh số theo bước (3a, 3b, 3a1); mỗi nhánh kết thúc rõ ràng: quay về bước nào, kết thúc thành công hay thất bại.
- Liệt kê hết điều kiện mở rộng trước, rồi mới viết cách xử lý (theo cách làm của Alistair Cockburn) [[—]].

**Ôn lại:** [LT-15](#/bai/lt-15)

### [Kiến thức] Viết giúp tôi một user story và acceptance criteria cho chức năng chuyển tiền.

**Người phỏng vấn muốn biết:** bạn viết được ngay, đúng cấu trúc. Hãy viết ra giấy hoặc nói to.

**Ý chính nên nêu**
- Câu story đủ ba vế: Là [vai trò], tôi muốn [việc], để [lợi ích].
- Acceptance criteria dạng Given–When–Then: ít nhất 1 tình huống thành công và 2 tình huống lỗi.
- Nêu thêm quy tắc liên quan và tham chiếu màn hình.

**Trả lời mẫu**

> **Story:** Là khách hàng cá nhân, tôi muốn được báo ngay khi số tiền vượt số dư hoặc hạn mức còn lại, để không phải đi tới bước xác thực rồi mới biết không chuyển được.
>
> **Tình huống 1:** Cho trước số dư 5 triệu, hạn mức còn 20 triệu; khi khách nhập 3 triệu; thì hiển thị màn hình xác nhận kèm phí.
>
> **Tình huống 2:** Cho trước số dư 5 triệu; khi nhập 6 triệu; thì báo số dư không đủ và giữ khách ở màn hình nhập.
>
> **Tình huống 3:** Cho trước hạn mức còn 2 triệu; khi nhập 3 triệu; thì báo vượt hạn mức kèm hạn mức còn lại.

**Ôn lại:** [LT-10](#/bai/lt-10), [LT-16](#/bai/lt-16)

### [Kiến thức] INVEST là gì? Story quá lớn thì bạn tách thế nào?

**Người phỏng vấn muốn biết:** bạn làm được backlog dùng thật.

**Ý chính nên nêu**
- INVEST (Bill Wake): Independent, Negotiable, Valuable, Estimable, Small, Testable [[—]].
- Tách theo **lát dọc**, mỗi story vẫn có giá trị: theo bước quy trình, theo biến thể quy tắc, theo biến thể dữ liệu, đơn giản trước phức tạp sau, theo thao tác tạo/xem/sửa/xóa… (các mẫu tách của Richard Lawrence).
- Không tách theo tầng kỹ thuật ("làm giao diện", "làm API").
- Luồng lỗi về tiền không để sau, kể cả ở bản mỏng nhất.

**Ôn lại:** [LT-16](#/bai/lt-16)

### [Kiến thức] Definition of Ready và Definition of Done khác nhau thế nào?

**Người phỏng vấn muốn biết:** bạn hiểu Scrum đúng chuẩn, không chỉ dùng từ.

**Ý chính nên nêu**
- Definition of Done là cam kết chính thức của Increment trong Scrum Guide [[Scrum]].
- Definition of Ready **không có** trong Scrum Guide; là danh sách kiểm tra nhiều nhóm tự đặt để biết story đủ rõ để đưa vào Sprint.
- Ví dụ DoR của BA: đủ ba vế, có acceptance criteria gồm cả tình huống lỗi, quy tắc đã được xác nhận, có wireframe, phụ thuộc đã nêu.

**Ôn lại:** [LT-16](#/bai/lt-16)

### [Tình huống] Tài liệu đã được duyệt, nghiệp vụ lại muốn sửa. Bạn làm gì?

**Người phỏng vấn muốn biết:** bạn có quy trình quản lý thay đổi, đúng ý câu "cập nhật tài liệu theo thay đổi đã được phê duyệt" trong JD.

**Ý chính nên nêu**
- Không sửa thẳng vào bản đã duyệt. Ghi nhận thành yêu cầu thay đổi (CR).
- Phân tích tác động: yêu cầu, màn hình, API, ca kiểm thử nào bị ảnh hưởng (dùng ma trận truy vết), công sức, tiến độ.
- Đưa người có thẩm quyền quyết định; chấp thuận thì cập nhật tài liệu, nâng phiên bản, ghi lịch sử thay đổi kèm mã CR, báo dev và test.

**Ôn lại:** [LT-24](#/bai/lt-24), [TH-12](#/bai/th-12)
