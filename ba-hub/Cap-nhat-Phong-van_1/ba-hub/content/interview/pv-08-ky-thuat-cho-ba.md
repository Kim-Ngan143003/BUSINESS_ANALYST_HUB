---
id: pv-08
title: "Kỹ thuật cho BA: API, dữ liệu, SQL, phối hợp UI/UX"
topic: Kỹ thuật
level: Trung cấp
order: 8
summary: Câu hỏi khi người phỏng vấn đến từ khối CNTT - API và REST, mã trạng thái HTTP, chống giao dịch trùng, viết yêu cầu tích hợp, SQL để kiểm tra dữ liệu, chất lượng dữ liệu, rà soát thiết kế UI/UX.
sources: [IETF, BABOK, ISO, OMG, W3S, —]
related: [lt-20, lt-23, th-06, th-07, th-05]
---

BA không cần viết code, nhưng cần **nói chuyện được với đội kỹ thuật**. Nhóm câu hỏi này kiểm tra mức hiểu đó. Nếu bạn có SQL hay Power BI, đây là chỗ để thể hiện.

### [Kiến thức] API là gì? Giải thích cho người không làm kỹ thuật.

**Người phỏng vấn muốn biết:** bạn hiểu và diễn giải được cho nghiệp vụ.

**Ý chính nên nêu**
- API là "hợp đồng" để hai hệ thống trao đổi: bên A gửi yêu cầu theo định dạng thỏa thuận, bên B trả phản hồi.
- Phần lớn API dùng kiểu REST, truyền qua HTTP, dữ liệu dạng JSON [[IETF]].
- Ví dụ: app gửi yêu cầu chuyển tiền, dịch vụ chuyển tiền trả về thành công hoặc mã lỗi.

**Trả lời mẫu**

> "Em hay ví API như quầy giao dịch giữa hai hệ thống: app điền 'phiếu yêu cầu' theo mẫu đã thống nhất, core banking xử lý rồi trả lại 'phiếu kết quả'. Việc của BA là thống nhất trên phiếu đó có những thông tin gì, và mọi loại kết quả trả về, kể cả lỗi, sẽ được xử lý ra sao."

**Ôn lại:** [LT-23](#/bai/lt-23)

### [Kiến thức] Mã trạng thái HTTP 2xx, 4xx, 5xx nghĩa là gì?

**Người phỏng vấn muốn biết:** bạn đọc được kết quả kiểm thử API, log lỗi.

**Ý chính nên nêu**
- 2xx: thành công. 4xx: lỗi phía bên gọi (400 dữ liệu sai, 401 chưa xác thực, 403 không có quyền, 404 không tìm thấy). 5xx: lỗi phía máy chủ (500, 503, 504) [[IETF]].
- Ngoài mã HTTP, nghiệp vụ cần **mã lỗi nghiệp vụ** riêng (số dư không đủ, vượt hạn mức), và BA phải định nghĩa danh sách này cùng thông báo cho khách.

**Ôn lại:** [LT-23](#/bai/lt-23)

### [Tình huống] Mạng chập chờn, app gửi lệnh chuyển tiền hai lần. Yêu cầu của bạn là gì?

**Người phỏng vấn muốn biết:** bạn nghĩ tới rủi ro trùng giao dịch, chuyện sống còn với tiền.

**Ý chính nên nêu**
- Mỗi lệnh có **mã yêu cầu duy nhất**; hệ thống nhận cùng mã thì không xử lý lần hai, trả lại kết quả của lần đầu (gọi lại an toàn, idempotency) [[—]].
- Giao diện: khóa nút xác nhận sau lần bấm đầu, hiển thị trạng thái đang xử lý.
- Ghi nhật ký để đối soát.

**Ôn lại:** [LT-23](#/bai/lt-23)

### [Kiến thức] Khi viết yêu cầu tích hợp giữa hai hệ thống, bạn cần làm rõ những gì?

**Người phỏng vấn muốn biết:** bạn viết yêu cầu tích hợp đủ cho đội kỹ thuật làm.

**Ý chính nên nêu**
- Bên gọi, bên nhận, mục đích nghiệp vụ, thời điểm gọi.
- Dữ liệu gửi đi, dữ liệu nhận về.
- Đồng bộ hay bất đồng bộ; thời gian chờ tối đa.
- Chống trùng; bảng mã lỗi nghiệp vụ và hành động tương ứng; xử lý **hết thời gian chờ**.
- Ghi nhật ký, che dữ liệu nhạy cảm; đội phụ trách.
- Vẽ sơ đồ tuần tự có nhánh lỗi [[OMG]]. BABOK gọi đây là phân tích giao tiếp (interface analysis) [[BABOK]].

**Ôn lại:** [LT-23](#/bai/lt-23), [LT-18](#/bai/lt-18)

### [Kiến thức] Bạn dùng SQL thế nào trong công việc BA?

**Người phỏng vấn muốn biết:** bạn tự phân tích dữ liệu được, đúng yêu cầu "phân tích dữ liệu" trong JD.

**Ý chính nên nêu**
- Tìm hiểu hiện trạng bằng số liệu (bao nhiêu khách, bao nhiêu giao dịch lỗi, theo kênh nào).
- Kiểm tra dữ liệu khi UAT (ví dụ tài khoản đã khóa mà vẫn có giao dịch thành công).
- Viết yêu cầu báo cáo rõ hơn vì biết dữ liệu nằm ở bảng nào.
- Kể được các câu lệnh cơ bản: SELECT, WHERE, JOIN, GROUP BY, HAVING, CASE [[W3S]].

**Trả lời mẫu**

> "Ví dụ để biết tỷ lệ giao dịch thất bại theo kênh, em dùng GROUP BY theo kênh, đếm tổng và đếm số giao dịch thất bại bằng CASE. Khi UAT, em viết sẵn vài câu kiểm tra quy tắc, ví dụ tìm tài khoản đang khóa mà vẫn có giao dịch thành công. Câu đó trả về rỗng là đúng."

**Ôn lại:** [TH-06](#/bai/th-06)

### [Kiến thức] Bạn đảm bảo chất lượng dữ liệu trong yêu cầu thế nào?

**Người phỏng vấn muốn biết:** ý thức về dữ liệu, mảng ngày càng quan trọng ở ngân hàng.

**Ý chính nên nêu**
- Dùng các đặc tính chất lượng dữ liệu (ISO/IEC 25012): chính xác, đầy đủ, nhất quán, kịp thời [[ISO]]; thêm tính duy nhất (không trùng khách hàng).
- Viết thành yêu cầu đo được: họ tên lấy từ chip CCCD không cho sửa tay; một số giấy tờ chỉ ứng với một CIF; báo cáo cập nhật trước 7:00.
- Từ điển dữ liệu: phân biệt rõ các khái niệm dễ nhầm như "số dư" và "số dư khả dụng".

**Ôn lại:** [LT-20](#/bai/lt-20)

### [Kiến thức] Khi rà soát thiết kế của UI/UX, bạn kiểm tra những gì?

**Người phỏng vấn muốn biết:** bạn phối hợp với UI/UX đúng vai, đúng ý "phối hợp UI/UX và Technical" trong JD.

**Ý chính nên nêu**
- BA không chấm đẹp xấu mà kiểm tra **thiết kế có đáp ứng yêu cầu không** (xác nhận yêu cầu) [[BABOK]].
- Mỗi bước use case có màn hình; có màn hình cho mọi luồng lỗi; trường và quy tắc kiểm tra khớp FSD; nội dung thông báo khớp danh mục; thông tin bắt buộc (phí, điều khoản) hiển thị trước khi xác nhận.
- Có thể dựa thêm vào các nguyên tắc khả dụng của Jakob Nielsen khi góp ý [[—]].

**Ôn lại:** [LT-23](#/bai/lt-23), [TH-05](#/bai/th-05)
