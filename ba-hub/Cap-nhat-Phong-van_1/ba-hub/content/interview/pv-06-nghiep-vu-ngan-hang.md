---
id: pv-06
title: Nghiệp vụ, sản phẩm và quy định ngân hàng
topic: Domain ngân hàng
level: Trung cấp
order: 6
summary: Câu hỏi kiểm tra "am hiểu hoạt động ngân hàng, sản phẩm dịch vụ và quy trình nghiệp vụ" - hệ thống chính, CASA, quy trình tín dụng, luồng giao dịch thẻ, chuyển tiền và đối soát, các văn bản quy định thường gặp.
sources: [NHNN, PCI, Basel, —]
related: [lt-13, lt-25]
---

Với ứng viên từng làm ngân hàng, người phỏng vấn sẽ hỏi sâu hơn để xem bạn hiểu **từ góc nhìn hệ thống và quy trình**, không chỉ từ góc nhìn phục vụ khách hàng.

> [!WARNING]
> Văn bản pháp luật ngân hàng thay đổi thường xuyên. Trước buổi phỏng vấn, tra lại bản đang có hiệu lực trên sbv.gov.vn hoặc vbpl.vn. Nói đúng tên và nội dung chính quan trọng hơn thuộc số điều.

### [Kiến thức] Kể tên các hệ thống chính trong một ngân hàng bán lẻ.

**Người phỏng vấn muốn biết:** bạn hình dung được bức tranh hệ thống mình sẽ làm việc cùng.

**Ý chính nên nêu**
- Core banking (sổ cái, tài khoản, tiền gửi, cho vay, hạch toán); kênh số (Internet/Mobile banking); payment hub; quản lý thẻ; LOS (khởi tạo khoản vay); CRM; AML/chống gian lận; kho dữ liệu và báo cáo [[—]].
- Nêu một ví dụ yêu cầu chạm nhiều hệ thống, như chuyển tiền: app → API gateway → dịch vụ chuyển tiền → core → hệ thống thanh toán liên ngân hàng.

**Ôn lại:** [LT-13](#/bai/lt-13)

### [Kiến thức] CASA là gì? Vì sao ngân hàng quan tâm?

**Người phỏng vấn muốn biết:** hiểu biết kinh doanh cơ bản.

**Ý chính nên nêu**
- CASA: tiền gửi không kỳ hạn và tiết kiệm không kỳ hạn (current account, savings account).
- Là nguồn vốn chi phí thấp, nên ngân hàng muốn tăng tỷ lệ CASA. Vì vậy các tính năng giữ khách dùng tài khoản thanh toán hằng ngày (chuyển tiền, QR, thanh toán hóa đơn) rất được ưu tiên.

**Ôn lại:** [LT-13](#/bai/lt-13)

### [Kiến thức] Mô tả quy trình cho vay từ đầu đến cuối.

**Người phỏng vấn muốn biết:** bạn nắm một quy trình lõi của ngân hàng.

**Ý chính nên nêu**
- Tiếp nhận và hướng dẫn hồ sơ → thẩm định (khách hàng, phương án, khả năng trả nợ, tài sản bảo đảm) → phê duyệt theo thẩm quyền → ký hợp đồng tín dụng và bảo đảm → giải ngân → kiểm tra sau cho vay → thu nợ → tất toán, giải chấp.
- Quá hạn: nhắc nợ, cơ cấu, xử lý nợ; nợ được phân thành 5 nhóm theo mức rủi ro [[NHNN]].
- Văn bản chính: Thông tư 39/2016/TT-NHNN về hoạt động cho vay (đã sửa đổi nhiều lần).
- Nêu chỗ BA hay làm: đăng ký vay online, tự động tính DTI, luồng duyệt theo thẩm quyền, ký hợp đồng điện tử.

**Ôn lại:** [LT-25](#/bai/lt-25)

### [Kiến thức] Một giao dịch quẹt thẻ đi qua những bên nào?

**Người phỏng vấn muốn biết:** bạn hiểu luồng thẻ, một mảng phức tạp và nhiều yêu cầu.

**Ý chính nên nêu**
- Các bên: chủ thẻ, đơn vị chấp nhận thẻ, ngân hàng thanh toán thẻ, tổ chức chuyển mạch hoặc tổ chức thẻ quốc tế, ngân hàng phát hành.
- Ba giai đoạn: **cấp phép** (kiểm tra, tạm giữ tiền ngay lúc giao dịch) → **bù trừ** (đối chiếu dữ liệu) → **quyết toán** (chuyển tiền thật giữa các ngân hàng).
- Có thêm tra soát, khiếu nại khi khách phản ánh giao dịch sai.
- Thẻ gồm ghi nợ, tín dụng, trả trước theo Thông tư 18/2024/TT-NHNN; dữ liệu thẻ phải tuân thủ PCI DSS [[NHNN]] [[PCI]].

**Ôn lại:** [LT-25](#/bai/lt-25)

### [Tình huống] Khách chuyển tiền liên ngân hàng, app báo "đang xử lý" mãi. Hệ thống nên xử lý thế nào?

**Người phỏng vấn muốn biết:** bạn nghĩ tới luồng lỗi về tiền, chỗ hay xảy ra sự cố nhất.

**Ý chính nên nêu**
- Khi hết thời gian chờ, giao dịch chuyển sang trạng thái **chờ đối soát**, không tự hủy tạm giữ ngay (vì có thể tiền đã tới người nhận).
- Đối soát với hệ thống thanh toán liên ngân hàng: khớp thì hạch toán thành công, không khớp thì hoàn tiền.
- Thông báo cho khách kết quả cuối cùng; CSKH tra được trạng thái.
- Chống trùng: gửi lại cùng mã yêu cầu thì không được trừ tiền hai lần.

**Ôn lại:** [LT-14](#/bai/lt-14), [LT-23](#/bai/lt-23)

### [Kiến thức] Bạn biết những quy định nào liên quan tới mở tài khoản và giao dịch trực tuyến?

**Người phỏng vấn muốn biết:** bạn có ý thức tuân thủ, điều bắt buộc với BA ngân hàng.

**Ý chính nên nêu**
- Thông tư 17/2024/TT-NHNN (đã sửa đổi bởi Thông tư 25/2025/TT-NHNN) về mở và sử dụng tài khoản thanh toán, gồm mở bằng phương tiện điện tử và đối chiếu sinh trắc học [[NHNN]].
- Quyết định 2345/QĐ-NHNN về giải pháp an toàn trong thanh toán trực tuyến và thẻ, gồm xác thực sinh trắc học theo ngưỡng giá trị giao dịch.
- Nghị định 52/2024/NĐ-CP về thanh toán không dùng tiền mặt.
- Luật Các tổ chức tín dụng 2024 là khung chung.
- Cách làm việc: yêu cầu tuân thủ phải ghi văn bản và điều khoản, có Pháp chế xác nhận.

**Trả lời mẫu**

> "Em không thuộc hết từng điều, nhưng em biết các nhóm văn bản chính và luôn tra bản đang có hiệu lực trước khi đưa vào tài liệu. Với tính năng mở tài khoản online, em sẽ ghi rõ điều khoản liên quan trong mục tuân thủ của BRD và mời Pháp chế xác nhận trước khi chốt."

**Ôn lại:** [LT-13](#/bai/lt-13), [LT-25](#/bai/lt-25)

### [Kiến thức] Đối soát là gì? BA cần quan tâm gì khi viết yêu cầu đối soát?

**Người phỏng vấn muốn biết:** bạn hiểu nghiệp vụ hậu kiểm, phần ít người để ý.

**Ý chính nên nêu**
- Đối soát: so khớp số liệu giữa hai hệ thống hoặc hai bên (ngân hàng với đối tác, app với core).
- Cần xác định: nguồn dữ liệu, tần suất, thời điểm chốt (cut-off), tiêu chí khớp, cách xử lý chênh lệch, ai duyệt, báo cáo kết quả.
- Liên quan trực tiếp tới tiền của khách, nên luồng chênh lệch phải rõ ràng.

**Ôn lại:** [LT-13](#/bai/lt-13)

### [Kiến thức] PCI DSS ảnh hưởng gì tới yêu cầu bạn viết?

**Người phỏng vấn muốn biết:** bạn biết các yêu cầu bảo mật dữ liệu thẻ.

**Ý chính nên nêu**
- PCI DSS là bộ tiêu chuẩn bảo mật dữ liệu thẻ của PCI SSC; phiên bản hiện hành là 4.0.1 [[PCI]].
- Ví dụ yêu cầu: không hiển thị đầy đủ số thẻ, không lưu mã bảo mật sau khi cấp phép, chỉ người có nhu cầu công việc mới được xem dữ liệu thẻ, che dữ liệu trong nhật ký.

**Ôn lại:** [LT-13](#/bai/lt-13)

### [Hành vi] Kinh nghiệm làm ngân hàng trước đây giúp gì cho bạn khi làm BA?

**Người phỏng vấn muốn biết:** bạn biến kinh nghiệm cũ thành lợi thế cho vị trí mới như thế nào. Câu này dành riêng cho người chuyển từ vị trí khác sang BA.

**Ý chính nên nêu**
- Hiểu sản phẩm và quy trình từ phía khách hàng: biết khách hay vướng ở đâu, khiếu nại gì nhiều.
- Hiểu cách các bộ phận trong ngân hàng phối hợp với nhau.
- Nếu đã từng viết hướng dẫn sử dụng hệ thống: đó là kỹ năng viết tài liệu cho người dùng, gần với BA.
- Nói bằng ngôn ngữ BA: quy trình, điểm đau, yêu cầu, hệ thống.

**Trả lời mẫu (khung để bạn điền ví dụ thật)**

> "Khi làm [vị trí cũ] ở ngân hàng, em tiếp xúc trực tiếp với [loại vấn đề khách gặp]. Em hiểu chỗ quy trình [cụ thể] làm khách chờ lâu vì [nguyên nhân]. Khi làm BA, em mang góc nhìn đó vào: mỗi yêu cầu em đều tự hỏi khách sẽ vướng ở bước nào. Ngoài ra em từng [việc cụ thể, ví dụ viết hướng dẫn sử dụng nội bộ cho hệ thống X], nên em quen với việc viết sao cho người khác đọc là làm theo được."

**Nên tránh:** kể lại công việc cũ theo kiểu liệt kê nhiệm vụ. Hãy nói nó giúp gì cho vai trò BA.

**Ôn lại:** [LT-25](#/bai/lt-25)
