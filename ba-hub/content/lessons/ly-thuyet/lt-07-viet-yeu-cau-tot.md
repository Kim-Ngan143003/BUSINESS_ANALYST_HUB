---
id: lt-07
title: Viết một yêu cầu tốt theo ISO/IEC/IEEE 29148
type: ly-thuyet
stage: 1
order: 7
topic: Viết yêu cầu
level: Cơ bản
duration: 45 phút
tools: []
sources: [ISO, BABOK]
tags: [shall, đặc tính yêu cầu, cú pháp yêu cầu, mã yêu cầu]
summary: Các đặc tính của một yêu cầu tốt và của một bộ yêu cầu, cách dùng shall/should/will, cú pháp điều kiện–chủ thể–hành động–đối tượng–ràng buộc và lỗi thường gặp khi viết.
---

## Mục tiêu bài học

- Kiểm tra được một yêu cầu theo các đặc tính của ISO/IEC/IEEE 29148.
- Viết yêu cầu theo một cú pháp thống nhất.
- Nhận ra và sửa các lỗi viết yêu cầu hay gặp.

## Đặc tính của một yêu cầu tốt

ISO/IEC/IEEE 29148:2018 liệt kê các đặc tính mà **từng yêu cầu** nên có [[ISO]]. Diễn giải lại:

| Đặc tính | Nghĩa là | Câu hỏi để tự kiểm |
|---|---|---|
| Cần thiết (Necessary) | Bỏ đi thì giải pháp thiếu một năng lực quan trọng | Nếu xóa yêu cầu này, có ai phàn nàn không? |
| Phù hợp (Appropriate) | Mức chi tiết hợp với tầng tài liệu đang viết | Đây là yêu cầu kinh doanh hay chi tiết kỹ thuật lạc chỗ? |
| Không mơ hồ (Unambiguous) | Chỉ hiểu được theo một cách | Hai người đọc có hiểu giống nhau không? |
| Đầy đủ (Complete) | Đủ thông tin để hiểu, không cần đoán | Còn thiếu điều kiện, đơn vị, ngoại lệ nào không? |
| Đơn nhất (Singular) | Chỉ nói một điều | Có chữ "và", "hoặc" nối hai yêu cầu không? |
| Khả thi (Feasible) | Làm được trong ràng buộc của dự án | Công nghệ, ngân sách, thời gian có cho phép không? |
| Kiểm chứng được (Verifiable) | Có cách chứng minh đã đáp ứng | Viết được ca kiểm thử cho nó không? |
| Đúng (Correct) | Phản ánh đúng nhu cầu gốc | Bên liên quan có xác nhận không? |
| Tuân thủ quy ước (Conforming) | Viết đúng mẫu, đúng thuật ngữ đã thống nhất | Đã dùng đúng mẫu câu và thuật ngữ trong glossary chưa? |

Ngoài ra, **cả bộ yêu cầu** cần: đầy đủ, nhất quán (không mâu thuẫn), khả thi, dễ hiểu, và xác nhận được với bên liên quan [[ISO]].

BABOK cũng nêu các đặc tính chất lượng tương tự khi nói về task kiểm tra yêu cầu (7.2) [[BABOK]].

## Dùng động từ cho đúng

Tiêu chuẩn quy ước cách dùng từ trong tài liệu yêu cầu tiếng Anh [[ISO]]:

| Từ | Dùng cho | Tiếng Việt thường dùng |
|---|---|---|
| **shall** | Yêu cầu bắt buộc | "phải" |
| **should** | Mục tiêu, điều mong muốn | "nên" |
| **will** | Mô tả sự việc, ý định, không phải yêu cầu | "sẽ" |
| **may** | Điều được phép, tùy chọn | "có thể" |

> [!WARNING]
> Trong tài liệu tiếng Việt, hãy thống nhất ngay từ đầu: **"phải"** là bắt buộc, **"nên"** là mong muốn. Ghi quy ước này ở phần đầu tài liệu. Tránh trộn lẫn "cần", "sẽ", "phải" cho cùng một mức độ.

## Cú pháp gợi ý

29148 đưa ra gợi ý về cấu trúc một câu yêu cầu, gồm các thành phần [[ISO]]:

**[Điều kiện] + [Chủ thể] + [Hành động] + [Đối tượng] + [Ràng buộc]**

> [!EXAMPLE]
> **Khi** khách hàng xác nhận thông tin CCCD *(điều kiện)*, **hệ thống** *(chủ thể)* **phải gửi** *(hành động)* **mã OTP gồm 6 chữ số tới số điện thoại khách đã đăng ký** *(đối tượng)* **trong vòng 10 giây** *(ràng buộc)*.

Mỗi yêu cầu nên có thêm các thuộc tính để quản lý: **mã định danh** (FR-OTP-01), nguồn (ai yêu cầu), độ ưu tiên, trạng thái, lý do. Mã giúp truy vết từ yêu cầu kinh doanh xuống chức năng và ca kiểm thử.

## Lỗi thường gặp và cách sửa

| Lỗi | Ví dụ sai | Sửa lại |
|---|---|---|
| Từ mơ hồ | Hệ thống phải xử lý **nhanh**, giao diện **thân thiện** | Thay bằng số đo cụ thể |
| Gộp nhiều yêu cầu | Hệ thống phải gửi OTP **và** lưu nhật ký **và** khóa tài khoản sau 5 lần sai | Tách thành 3 yêu cầu có 3 mã |
| Viết thiết kế thay vì yêu cầu | Hệ thống phải có **nút màu xanh** ở góc phải | Hệ thống phải cho phép khách gửi lại OTP (vị trí nút để ở phần thiết kế) |
| Dùng từ phủ định kép | Hệ thống không được không cho phép… | Viết ở dạng khẳng định |
| Từ "v.v.", "và các trường hợp khác" | Kiểm tra CCCD, hộ chiếu, v.v. | Liệt kê đủ, hoặc tham chiếu một danh sách cụ thể |
| Thiếu ngoại lệ | Hệ thống phải mở tài khoản sau khi eKYC thành công | Bổ sung: nếu eKYC thất bại 3 lần thì chuyển hồ sơ sang hàng chờ duyệt thủ công |
| Không kiểm chứng được | Hệ thống phải luôn hoạt động | Hệ thống phải sẵn sàng 99,9% thời gian mỗi tháng, trừ giờ bảo trì đã báo trước |

## Bài tập

- [ ] Chấm 5 yêu cầu sau theo bảng 9 đặc tính, rồi viết lại: (1) "Hệ thống phải cho phép tra cứu nhanh vật tư." (2) "Bác sĩ và điều dưỡng phải xem và sửa được thông tin giường." (3) "Giao diện cần đẹp." (4) "Hệ thống sẽ gửi email." (5) "Báo cáo tồn kho hiển thị đầy đủ thông tin, v.v."
- [ ] Viết 5 yêu cầu chức năng cho chức năng "chuyển tiền nhanh 24/7" theo đúng cú pháp 5 thành phần, có mã yêu cầu.

## Nguồn tham khảo

- ISO/IEC/IEEE 29148:2018, *Systems and software engineering — Life cycle processes — Requirements engineering*, mục 5.2 (đặc tính và cách viết yêu cầu).
- IIBA, *BABOK Guide v3*, mục 7.2 (Verify Requirements).
