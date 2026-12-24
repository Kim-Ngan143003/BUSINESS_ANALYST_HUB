---
id: pv-04
title: "Mô hình hóa: BPMN, UML, ERD và sơ đồ tuần tự"
topic: Mô hình hóa
level: Trung cấp
order: 4
summary: Câu hỏi về vẽ quy trình BPMN, các loại gateway, AS-IS và TO-BE, sơ đồ use case, sơ đồ tuần tự cho luồng tích hợp, ERD và bản số quan hệ.
sources: [OMG, BABOK, ISO]
related: [lt-11, lt-12, lt-20, lt-23, th-01, th-02]
---

Người phỏng vấn hay đưa giấy bút và nói "vẽ thử cho tôi xem". Luyện vẽ tay nhanh các sơ đồ dưới đây trong 3–5 phút, vừa vẽ vừa giải thích.

### [Kiến thức] BPMN có những nhóm ký hiệu nào?

**Người phỏng vấn muốn biết:** bạn vẽ theo chuẩn hay vẽ flowchart tự do.

**Ý chính nên nêu**
- Đối tượng luồng: event (bắt đầu, trung gian, kết thúc), activity (task, sub-process), gateway.
- Đối tượng kết nối: sequence flow (trong một pool), message flow (giữa hai pool), association.
- Làn bơi: pool (một bên tham gia), lane (vai trò trong bên đó).
- Dữ liệu và chú thích: data object, data store, text annotation [[OMG]].

**Ôn lại:** [LT-12](#/bai/lt-12)

### [Kiến thức] Phân biệt gateway Exclusive, Parallel và Inclusive.

**Người phỏng vấn muốn biết:** bạn dùng đúng logic rẽ nhánh. Đây là câu hay bị trả lời sai.

**Ý chính nên nêu**
- Exclusive (X): chỉ **một** nhánh được đi theo điều kiện.
- Parallel (+): **tất cả** nhánh chạy song song; gộp thì chờ đủ tất cả.
- Inclusive (O): **một hoặc nhiều** nhánh có điều kiện đúng.
- Tách bằng loại nào thì gộp bằng loại đó [[OMG]].

**Trả lời mẫu**

> "Ví dụ khi duyệt hồ sơ vay: 'Hồ sơ hợp lệ?' là gateway Exclusive, vì chỉ đi một nhánh có hoặc không. Sau khi hợp lệ, kiểm soát viên duyệt và chuyên viên chuẩn bị hợp đồng làm song song, nên em dùng Parallel để tách, rồi gộp lại cũng bằng Parallel trước bước giải ngân."

**Ôn lại:** [LT-12](#/bai/lt-12)

### [Kiến thức] Sequence flow và message flow khác nhau thế nào?

**Người phỏng vấn muốn biết:** bạn biết quy tắc quan trọng nhất của BPMN.

**Ý chính nên nêu**
- Sequence flow (nét liền) chỉ thứ tự công việc **trong cùng một pool**.
- Message flow (nét đứt) là trao đổi thông tin **giữa hai pool**.
- Sequence flow **không được** đi qua ranh giới pool [[OMG]].
- Ví dụ: khách hàng gửi hồ sơ cho ngân hàng là message flow.

**Ôn lại:** [LT-12](#/bai/lt-12), [TH-01](#/bai/th-01)

### [Tình huống] Vẽ giúp tôi quy trình mở tài khoản online bằng eKYC.

**Người phỏng vấn muốn biết:** bạn vẽ nhanh, có cấu trúc, nhớ luồng lỗi.

**Ý chính nên nêu**
- Hai pool: Khách hàng, Ngân hàng (có thể chia lane: hệ thống eKYC, core banking, vận hành).
- Luồng chính: nhập số điện thoại và OTP → quét chip CCCD → quay video khuôn mặt → đối chiếu sinh trắc học → tạo CIF và tài khoản → gửi SMS.
- Gateway "Khớp?": không khớp sau 3 lần thì chuyển hồ sơ sang xử lý thủ công.
- Giữa khách và ngân hàng dùng message flow.
- Vừa vẽ vừa nói ra các giả định: "em giả định khách có CCCD gắn chip, điện thoại có NFC".

**Ôn lại:** [TH-01](#/bai/th-01)

### [Kiến thức] AS-IS và TO-BE dùng để làm gì?

**Người phỏng vấn muốn biết:** bạn dùng mô hình để phân tích, không chỉ để minh họa.

**Ý chính nên nêu**
- AS-IS: quy trình hiện tại, vẽ đúng như đang làm, đánh dấu điểm nghẽn, có số liệu thời gian.
- TO-BE: quy trình sau thay đổi.
- So sánh hai bản để thấy bước bỏ, bước tự động hóa, vai trò thay đổi → làm đầu vào cho phân tích khoảng cách và yêu cầu chuyển đổi (đào tạo, đổi quyền) [[BABOK]].

**Ôn lại:** [LT-12](#/bai/lt-12), [LT-17](#/bai/lt-17)

### [Kiến thức] Khi nào bạn dùng sơ đồ tuần tự (sequence diagram)?

**Người phỏng vấn muốn biết:** bạn làm việc được với đội kỹ thuật về tích hợp.

**Ý chính nên nêu**
- Sơ đồ tuần tự là sơ đồ UML thể hiện các bên trao đổi thông điệp theo thứ tự thời gian [[OMG]].
- Dùng khi bàn luồng tích hợp giữa app, dịch vụ trung gian, core banking, đối tác.
- Luôn vẽ khối `alt` cho nhánh lỗi và **hết thời gian chờ**; với giao dịch tiền phải nêu tạm giữ, hạch toán, hủy tạm giữ, đối soát.

**Ôn lại:** [LT-23](#/bai/lt-23)

### [Kiến thức] ERD là gì? Đọc giúp tôi quan hệ "một khách hàng có nhiều tài khoản".

**Người phỏng vấn muốn biết:** bạn hiểu dữ liệu, vì JD có yêu cầu phân tích dữ liệu.

**Ý chính nên nêu**
- ERD gồm thực thể, thuộc tính, khóa, quan hệ và bản số.
- Khách hàng – Tài khoản: một khách có **không hoặc nhiều** tài khoản; mỗi tài khoản thuộc **đúng một** khách (nếu ngân hàng không có tài khoản đồng sở hữu).
- Khoản vay – Tài sản bảo đảm là nhiều–nhiều, cần thực thể trung gian.
- BA làm ở mức khái niệm và logic; mức vật lý là của đội kỹ thuật [[BABOK]].

**Trả lời mẫu**

> "Khi vẽ ERD với nghiệp vụ, em hay hỏi 'luôn luôn hay có thể': một tài khoản luôn luôn chỉ có một chủ, hay có thể có đồng sở hữu? Câu trả lời quyết định bản số, và thường lộ ra một quy tắc nghiệp vụ mà chưa ai ghi."

**Ôn lại:** [LT-20](#/bai/lt-20)

### [Kiến thức] Ma trận CRUD giúp gì cho BA?

**Người phỏng vấn muốn biết:** bạn có công cụ để kiểm tra chéo chức năng và dữ liệu.

**Ý chính nên nêu**
- Hàng là chức năng, cột là thực thể; ghi Tạo, Đọc, Sửa, Xóa.
- Cột không có "Tạo": dữ liệu đến từ đâu? Thiếu chức năng hay thiếu giao tiếp hệ thống?
- Cột không có "Đọc": lưu mà không ai dùng, có thể thiếu báo cáo.
- Ngân hàng thường không xóa cứng mà đổi trạng thái; cần ghi rõ chính sách lưu trữ.

**Ôn lại:** [LT-20](#/bai/lt-20)
