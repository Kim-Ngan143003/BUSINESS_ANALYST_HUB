---
id: pv-02
title: Tiếp nhận, thu thập và phân tích yêu cầu
topic: Yêu cầu
level: Cơ bản
order: 2
summary: Câu hỏi về cách làm việc với bên liên quan, kỹ thuật thu thập yêu cầu, phân loại yêu cầu, yêu cầu phi chức năng, cách viết một yêu cầu tốt và quy tắc nghiệp vụ.
sources: [BABOK, ISO]
related: [lt-04, lt-05, lt-06, lt-07, lt-19]
---

Đây là nhóm câu hỏi trọng tâm của gần như mọi JD BA. Người phỏng vấn thường hỏi tiếp theo câu trả lời của bạn, nên hãy chuẩn bị sẵn **một tình huống thật** để kể.

### [Kiến thức] Bạn dùng những kỹ thuật nào để thu thập yêu cầu? Khi nào dùng cái nào?

**Người phỏng vấn muốn biết:** bạn có "hộp đồ nghề" đa dạng và biết chọn theo tình huống.

**Ý chính nên nêu**
- Phỏng vấn: hiểu sâu một người. Workshop: nhiều bên thống nhất nhanh. Quan sát: người dùng khó tự mô tả việc họ làm. Khảo sát: cần ý kiến số đông. Phân tích tài liệu: có quy trình, quy định sẵn. Prototype: người dùng cần "nhìn thấy" mới góp ý được [[BABOK]].
- Thường kết hợp: đọc tài liệu → phỏng vấn → quan sát → workshop → prototype.

**Trả lời mẫu**

> "Em thường bắt đầu bằng đọc tài liệu có sẵn để không hỏi lại những gì đã có, rồi phỏng vấn người chủ chốt. Với quy trình thao tác nhiều, em xin ngồi quan sát vì người dùng hay bỏ qua những bước họ làm theo thói quen. Khi các bên có ý kiến khác nhau, em tổ chức workshop để chốt. Màn hình thì em đưa wireframe cho người dùng góp ý sớm."

**Ôn lại:** [LT-05](#/bai/lt-05)

### [Tình huống] Người dùng nói "Thêm cho chị nút xuất Excel". Bạn xử lý thế nào?

**Người phỏng vấn muốn biết:** bạn có biết đi từ **giải pháp được đề nghị** về **nhu cầu thật** không. Đây là câu kinh điển.

**Ý chính nên nêu**
- Không từ chối, không làm ngay. Hỏi "vì sao": xuất ra để làm gì, gửi cho ai, bao lâu một lần, xử lý tiếp thế nào.
- Nhu cầu thật có thể là báo cáo định kỳ, đối soát, hay chia sẻ số liệu, và có thể có giải pháp tốt hơn (báo cáo tự động, màn hình lọc sẵn).
- Ghi nhận cả yêu cầu gốc lẫn nhu cầu tìm ra, đề xuất phương án và để người dùng chọn.

**Trả lời mẫu**

> "Em sẽ hỏi chị xuất Excel để làm gì tiếp. Nếu chị trả lời là để mỗi sáng gửi số liệu cho kế toán, thì nhu cầu thật là kế toán cần số liệu hằng ngày. Khi đó có thể làm báo cáo tự gửi email hoặc cấp quyền xem cho kế toán, đỡ cho chị một bước thủ công. Em đưa cả hai phương án để chị chọn, kèm chi phí và thời gian."

**Nên tránh:** "Em sẽ làm theo yêu cầu" hoặc "Em sẽ giải thích là không cần".

**Ôn lại:** [LT-05](#/bai/lt-05), [LT-17](#/bai/lt-17)

### [Kiến thức] Làm sao để không bỏ sót bên liên quan?

**Người phỏng vấn muốn biết:** bạn có phương pháp, hay chỉ làm việc với người giao việc.

**Ý chính nên nêu**
- Đi theo quy trình (ai khởi tạo, xử lý, duyệt, nhận kết quả) và theo dữ liệu (ai tạo, sửa, đọc).
- Đối chiếu danh sách vai trò chuẩn: sponsor, chuyên gia nghiệp vụ, người dùng cuối, khách hàng, kỹ thuật, kiểm thử, vận hành, cơ quan quản lý, nhà cung cấp [[BABOK]].
- Hỏi ngược: "Ngoài anh chị, còn ai cần biết?"
- Xếp lên ma trận mức ảnh hưởng × mức tác động; lập bảng RACI.
- Trong ngân hàng: đừng quên **Pháp chế, Rủi ro, Vận hành, Kế toán**.

**Ôn lại:** [LT-04](#/bai/lt-04)

### [Tình huống] Hai phòng ban đưa ra hai yêu cầu mâu thuẫn nhau. Bạn làm gì?

**Người phỏng vấn muốn biết:** kỹ năng điều phối và trung lập.

**Ý chính nên nêu**
- Làm rõ từng bên **vì sao** cần như vậy; thường mâu thuẫn nằm ở giải pháp, không nằm ở mục tiêu.
- Đưa về mục tiêu chung của dự án và các ràng buộc (quy định, rủi ro, chi phí).
- Đề xuất phương án dung hòa nếu có; nếu không, đưa thông tin cho người có thẩm quyền quyết định.
- Ghi lại quyết định và lý do.

**Trả lời mẫu**

> "Em gặp riêng từng bên để hiểu lý do, rồi tổng hợp thành một bảng: mỗi phương án đáp ứng mục tiêu nào, ảnh hưởng ai, rủi ro gì. Nhiều khi nhìn bảng đó hai bên tự tìm được điểm chung. Nếu vẫn không thống nhất, em không tự quyết mà đưa bảng đó lên sponsor để quyết định, rồi ghi lại quyết định trong nhật ký dự án."

**Ôn lại:** [LT-04](#/bai/lt-04), [LT-21](#/bai/lt-21)

### [Kiến thức] Yêu cầu được phân loại thế nào?

**Người phỏng vấn muốn biết:** bạn nắm khung lý thuyết chuẩn.

**Ý chính nên nêu**
- Theo BABOK: yêu cầu **kinh doanh**, yêu cầu **bên liên quan**, yêu cầu **giải pháp** (chức năng và phi chức năng), yêu cầu **chuyển đổi** [[BABOK]].
- Cho một ví dụ ngắn cho mỗi loại.
- Yêu cầu chuyển đổi là tạm thời: đào tạo, chuyển dữ liệu, chạy song song.

**Ôn lại:** [LT-06](#/bai/lt-06)

### [Kiến thức] Yêu cầu phi chức năng là gì? Cho ví dụ trong ngân hàng.

**Người phỏng vấn muốn biết:** bạn có nghĩ tới chất lượng hệ thống, không chỉ tính năng.

**Ý chính nên nêu**
- Chức năng: hệ thống **làm gì**. Phi chức năng: làm việc đó **tốt tới mức nào**, chịu ràng buộc gì.
- Có thể dùng ISO/IEC 25010 làm danh mục: hiệu năng, bảo mật, tin cậy, khả năng tương tác, tương thích… [[ISO]]
- Yêu cầu phi chức năng phải **đo được**.

**Trả lời mẫu**

> "Ví dụ: 95% lượt chuyển tiền phải có kết quả trong 3 giây khi có 1.000 người dùng đồng thời; phiên đăng nhập tự hết hạn sau 5 phút không thao tác; hệ thống sẵn sàng 99,9% mỗi tháng. Em luôn kèm con số, vì 'nhanh' hay 'bảo mật' không kiểm thử được."

**Ôn lại:** [LT-06](#/bai/lt-06)

### [Kiến thức] Thế nào là một yêu cầu tốt?

**Người phỏng vấn muốn biết:** bạn có tiêu chuẩn chất lượng cho sản phẩm của chính mình.

**Ý chính nên nêu**
- Theo ISO/IEC/IEEE 29148: cần thiết, phù hợp, không mơ hồ, đầy đủ, đơn nhất, khả thi, kiểm chứng được, đúng, tuân thủ quy ước [[ISO]].
- Cú pháp gợi ý: điều kiện + chủ thể + hành động + đối tượng + ràng buộc.
- Lỗi hay gặp: từ mơ hồ, gộp nhiều ý, viết thiết kế thay vì yêu cầu, thiếu ngoại lệ.

**Trả lời mẫu**

> "Em kiểm bằng ba câu hỏi nhanh: hai người đọc có hiểu giống nhau không, có viết được ca kiểm thử không, và có chữ 'và' nào đang gộp hai yêu cầu không. Ví dụ em viết: 'Khi khách xác nhận thông tin, hệ thống phải gửi OTP 6 chữ số tới số điện thoại đã đăng ký trong vòng 10 giây'."

**Ôn lại:** [LT-07](#/bai/lt-07)

### [Kiến thức] Quy tắc nghiệp vụ là gì? Bạn mô tả quy tắc phức tạp bằng cách nào?

**Người phỏng vấn muốn biết:** bạn xử lý được logic nhiều điều kiện, chuyện rất phổ biến trong ngân hàng (phí, hạn mức, thẩm quyền).

**Ý chính nên nêu**
- Quy tắc nghiệp vụ là điều kiện, giới hạn, cách tính do tổ chức hoặc pháp luật đặt ra, độc lập với phần mềm [[BABOK]].
- Hai loại: định nghĩa (cách tính, phân loại) và hành vi (được làm, không được làm, có thể bị vi phạm).
- Gom về danh mục chung có mã, ghi nguồn và người sở hữu.
- Nhiều điều kiện thì dùng **bảng quyết định**, kiểm tra đủ tổ hợp và không chồng chéo.

**Ôn lại:** [LT-19](#/bai/lt-19)

### [Tình huống] Sau buổi phỏng vấn người dùng, bạn làm gì để chắc mình hiểu đúng?

**Người phỏng vấn muốn biết:** bạn có thói quen xác nhận lại, không làm theo trí nhớ.

**Ý chính nên nêu**
- Gửi biên bản trong 24 giờ: nội dung, vấn đề, mong muốn, câu hỏi mở, việc tiếp theo, hạn phản hồi.
- Vẽ lại quy trình và gửi người dùng xác nhận.
- Đối chiếu giữa các nguồn; chỗ nào mâu thuẫn thì hỏi lại.
- BABOK gọi bước này là xác nhận kết quả thu thập (task 4.3) [[BABOK]].

**Ôn lại:** [LT-05](#/bai/lt-05)
