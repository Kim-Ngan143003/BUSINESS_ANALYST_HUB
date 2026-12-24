---
id: pv-07
title: Câu hỏi tình huống (case) cho BA ngân hàng
topic: Tình huống
level: Trung cấp
order: 7
summary: Các bài tình huống thường gặp ở vòng chuyên môn - nhận một yêu cầu mới, phân tích tác động, đề xuất phương án, tối ưu quy trình, trải nghiệm khách hàng. Mỗi câu có khung trả lời theo từng bước.
sources: [BABOK, —]
related: [lt-17, lt-18, lt-21, lt-22, lt-24]
---

Câu hỏi tình huống không có đáp án duy nhất. Người phỏng vấn chấm **cách bạn suy nghĩ**: có hỏi lại để làm rõ không, có đi theo trình tự không, có nghĩ tới quy định, rủi ro, các bên liên quan và cách đo kết quả không.

> [!TIP]
> Khung chung cho mọi câu tình huống: **(1)** làm rõ mục tiêu và phạm vi → **(2)** tìm hiểu hiện trạng và nguyên nhân → **(3)** phân tích tác động, bên liên quan, quy định → **(4)** đưa phương án và đề xuất → **(5)** viết yêu cầu, review, duyệt → **(6)** hỗ trợ kiểm thử và đo kết quả. Nói to từng bước, mỗi bước 1–2 câu.

### [Tình huống] Khối Bán lẻ muốn cho khách tự tăng hạn mức chuyển tiền trên app. Bạn làm gì?

**Người phỏng vấn muốn biết:** bạn đi trọn một yêu cầu từ lúc nhận tới lúc chạy.

**Ý chính nên nêu**
- **Làm rõ**: vì sao muốn làm (khách phàn nàn phải ra quầy? cạnh tranh?), đo thành công bằng chỉ số gì.
- **Phạm vi**: tăng tới mức tối đa nào, khách cá nhân hay cả tổ chức, giảm hạn mức có trong phạm vi không.
- **Tác động**: app, dịch vụ hạn mức, core, CRM, chống gian lận, báo cáo; quy định về xác thực giao dịch; **rủi ro kẻ gian chiếm tài khoản rồi tăng hạn mức** [[BABOK]].
- **Phương án**: xác thực mạnh khi tăng, có thời gian chờ trước khi hạn mức mới có hiệu lực, thông báo cho khách.
- **Tài liệu, phê duyệt**: mời Pháp chế, Rủi ro review.
- **Đo**: số lượt tự đổi, số lượt ra quầy giảm, không phát sinh sự cố gian lận.

**Ôn lại:** [LT-18](#/bai/lt-18)

### [Tình huống] Thời gian tra soát giao dịch thẻ đang mất 15 ngày. Bạn phân tích thế nào?

**Người phỏng vấn muốn biết:** bạn tìm nguyên nhân gốc trước khi đưa giải pháp.

**Ý chính nên nêu**
- Lấy số liệu: phân bổ thời gian ở từng bước, thời gian làm và thời gian chờ.
- Vẽ quy trình AS-IS, tìm điểm nghẽn.
- Dùng 5 Whys và sơ đồ xương cá để tìm nguyên nhân gốc (ví dụ: CSKH không tra được giao dịch nên phiếu thiếu thông tin, bộ phận thẻ phải gọi lại khách) [[BABOK]].
- Lập bảng khoảng cách theo 4 chiều: quy trình, con người, hệ thống, dữ liệu.
- Đề xuất xử lý nguyên nhân gốc, đo lại sau khi chạy.

**Trả lời mẫu**

> "Em chưa vội đề xuất phần mềm. Trước tiên em xem 15 ngày nằm ở bước nào; thường thời gian chờ lớn hơn thời gian làm rất nhiều. Sau đó em hỏi 'vì sao' liên tiếp ở bước chờ lâu nhất. Nếu nguyên nhân là CSKH thiếu quyền xem giao dịch thẻ nên ghi phiếu thiếu thông tin, thì cấp quyền và chuẩn hóa mẫu phiếu có khi đã giảm được nửa thời gian, trước khi phải xây hệ thống mới."

**Ôn lại:** [LT-17](#/bai/lt-17)

### [Tình huống] Có ba phương án cho cùng một nhu cầu. Bạn đề xuất thế nào cho lãnh đạo?

**Người phỏng vấn muốn biết:** bạn tư vấn có căn cứ, đúng ý "tư vấn và đề xuất giải pháp" trong JD.

**Ý chính nên nêu**
- Luôn có phương án "không làm gì" để so sánh, và phương án tận dụng hệ thống hiện có.
- Đánh giá khả năng đáp ứng của hệ thống hiện hữu (yêu cầu × khả năng hiện có).
- Ma trận tiêu chí có trọng số; thống nhất tiêu chí và trọng số **trước khi** chấm; ghi căn cứ chấm [[BABOK]].
- Chi phí một lần, chi phí vận hành, lợi ích, thời gian hoàn vốn.
- Trình bày theo business case: nửa trang tóm tắt đầu tiên là quan trọng nhất.
- BA đề xuất, người có thẩm quyền quyết định.

**Ôn lại:** [LT-21](#/bai/lt-21)

### [Tình huống] Quy trình giải ngân vay mất 5 ngày. Làm sao rút ngắn?

**Người phỏng vấn muốn biết:** tư duy tối ưu vận hành.

**Ý chính nên nêu**
- Phân tích giá trị từng bước: tạo giá trị, cần cho kinh doanh, không tạo giá trị.
- Phần lớn thời gian thường là **chờ**, không phải làm.
- Hướng cải tiến: bỏ bước nhập lại, làm song song, tự động duyệt khoản nhỏ theo bảng quyết định, khách tự nộp giấy tờ và ký điện tử, đặt hạn xử lý từng bước.
- Không bỏ bước tuân thủ; chỉ làm chúng nhanh hơn, tự động hơn [[BABOK]].

**Ôn lại:** [LT-22](#/bai/lt-22), [LT-19](#/bai/lt-19)

### [Tình huống] Tỷ lệ khách bỏ ngang khi mở tài khoản online là 40%. Bạn làm gì?

**Người phỏng vấn muốn biết:** bạn kết hợp dữ liệu và trải nghiệm khách hàng.

**Ý chính nên nêu**
- Dùng dữ liệu để biết khách bỏ ở **bước nào** (phễu theo bước).
- Tìm lý do: lỗi kỹ thuật, bước quá khó (chụp CCCD, NFC), thông tin khó hiểu, chờ quá lâu. Dùng nhật ký lỗi, khảo sát, ghi âm tổng đài, kiểm thử với người dùng.
- Vẽ bản đồ hành trình khách hàng, đánh dấu điểm đau [[—]].
- Đề xuất thay đổi cho bước tệ nhất trước, đo lại trước và sau.

**Ôn lại:** [LT-22](#/bai/lt-22)

### [Tình huống] Bạn mới vào, được giao một hệ thống hoàn toàn chưa biết. Tuần đầu bạn làm gì?

**Người phỏng vấn muốn biết:** khả năng tự học và hòa nhập.

**Ý chính nên nêu**
- Đọc tài liệu có sẵn (BRD, FSD, hướng dẫn sử dụng, sơ đồ hệ thống).
- Trả lời 5 câu hỏi về sản phẩm: khách là ai, giá (lãi, phí), vòng đời, hệ thống tham gia, rủi ro và quy định.
- Gặp các bên liên quan chính, lập danh sách và ma trận.
- Dùng thử hệ thống trên môi trường kiểm thử; ngồi quan sát người dùng.
- Ghi lại thuật ngữ và câu hỏi mở; xin một người hướng dẫn.

**Ôn lại:** [LT-25](#/bai/lt-25), [LT-04](#/bai/lt-04)

### [Tình huống] Sắp tới hạn go-live, UAT phát hiện lỗi nghiêm trọng. BA làm gì?

**Người phỏng vấn muốn biết:** bạn bình tĩnh, đặt rủi ro lên trước, phối hợp tốt.

**Ý chính nên nêu**
- Xác nhận lỗi: đúng là lỗi so với yêu cầu, hay yêu cầu viết chưa rõ, hay nghiệp vụ hiểu khác.
- Đánh giá mức ảnh hưởng: có liên quan tiền, dữ liệu khách, tuân thủ không.
- Đưa các phương án cho người quyết định: lùi go-live, go-live có giới hạn (tắt tính năng lỗi), go-live kèm cách xử lý tạm thời; nêu rủi ro từng phương án.
- Sau sự cố: cập nhật tài liệu, ghi bài học kinh nghiệm.

**Trả lời mẫu**

> "Em sẽ không tự quyết go-live hay không. Việc của em là xác định nhanh lỗi nằm ở đâu và ảnh hưởng tới đâu. Nếu liên quan tới tiền của khách hoặc tuân thủ, em sẽ nói rõ rủi ro đó với người quyết định, kèm các phương án như lùi lịch hay tắt riêng tính năng lỗi."

**Ôn lại:** [LT-24](#/bai/lt-24)
