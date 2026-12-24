---
id: th-09
title: "Dựng mẫu FSD chuẩn trên Word: heading đánh số, mục lục, chú thích, theo dõi sửa đổi"
type: thuc-hanh
stage: 1
order: 9
topic: Cấu trúc tài liệu
level: Cơ bản
duration: 90 phút
tools: [Word, Confluence]
sources: [Tool, ISO]
tags: [Word, template, heading, mục lục, caption, track changes, FSD]
summary: Từng bước dựng một file mẫu FSD trên Microsoft Word với heading đánh số tự động, mục lục, bảng lặp tiêu đề, chú thích và tham chiếu chéo, đầu trang có phiên bản, theo dõi sửa đổi khi duyệt, rồi lưu thành template dùng lại.
---

## Bạn sẽ làm gì?

Tạo một file **mẫu FSD** (`Mau-FSD.dotx`) đúng dàn ý ở bài [Xây dựng tài liệu FSD](#/bai/lt-14), dùng lại được cho mọi dự án. Sau đó điền chức năng **FN-TRF-02 Chuyển tiền liên ngân hàng** vào để thử.

**Cần chuẩn bị**: Microsoft Word bản Microsoft 365 hoặc 2019 trở lên. Tên menu trong bài là bản tiếng Anh; nếu Word của bạn tiếng Việt, tên tương ứng ghi trong ngoặc. Thao tác dựa trên tài liệu hỗ trợ của Microsoft [[Tool]].

## Bước 1. Định dạng Style trước khi gõ chữ

Mọi định dạng nên đi qua **Style**, đừng tô đậm hay đổi cỡ chữ bằng tay. Có Style thì mục lục, đánh số và đổi giao diện cả tài liệu đều tự động.

1. Mở file trống. Ở tab **Home** (Trang đầu), nhóm **Styles**, chuột phải vào **Normal** → **Modify**.
2. Đặt font, ví dụ Arial hoặc Times New Roman, cỡ 11; **Format → Paragraph**: giãn dòng 1.15, cách đoạn sau 6pt.
3. Làm tương tự cho **Heading 1** (cỡ 16, đậm), **Heading 2** (cỡ 13, đậm), **Heading 3** (cỡ 11, đậm nghiêng).

> [!TIP]
> Nếu công ty có quy định font chữ cho tài liệu, theo quy định đó. Thứ quan trọng là **cả tài liệu chỉ dùng Style**, không định dạng tay.

## Bước 2. Đánh số heading tự động (1, 1.1, 1.1.1)

1. Đặt con trỏ vào một dòng đang dùng **Heading 1**.
2. **Home → Multilevel List** (Danh sách đa cấp) → trong thư viện, chọn mẫu có dạng **1 Heading 1 / 1.1 Heading 2 / 1.1.1 Heading 3**.
3. Từ giờ mọi dòng Heading 1, 2, 3 sẽ tự đánh số và tự đánh lại khi bạn thêm hoặc xóa mục.

Bật **View → Navigation Pane** (Ngăn Dẫn hướng) để thấy cây mục ở bên trái; kéo thả một mục trong ngăn này sẽ di chuyển cả nội dung của mục đó.

## Bước 3. Gõ khung tài liệu

Gõ các heading sau (chỉ heading, chưa cần nội dung):

```text
[Heading 1] Thông tin tài liệu
[Heading 1] Giới thiệu
   [Heading 2] Mục đích   [Heading 2] Phạm vi   [Heading 2] Quy ước   [Heading 2] Tài liệu tham chiếu
[Heading 1] Tổng quan hệ thống
[Heading 1] Người dùng và phân quyền
[Heading 1] Đặc tả chức năng
   [Heading 2] FN-xxx Tên chức năng
      [Heading 3] Thông tin chung        [Heading 3] Người dùng, điều kiện
      [Heading 3] Luồng xử lý            [Heading 3] Quy tắc áp dụng
      [Heading 3] Đặc tả màn hình        [Heading 3] Thông báo
      [Heading 3] Dữ liệu, trạng thái    [Heading 3] Giao tiếp hệ thống
      [Heading 3] Ghi chú, câu hỏi mở
[Heading 1] Quy tắc nghiệp vụ
[Heading 1] Dữ liệu
[Heading 1] Giao tiếp hệ thống
[Heading 1] Báo cáo, thông báo
[Heading 1] Yêu cầu phi chức năng liên quan
[Heading 1] Phụ lục
```

Dàn ý này dựa trên nội dung SRS của ISO/IEC/IEEE 29148 [[ISO]], đã điều chỉnh cho FSD như bài lý thuyết.

## Bước 4. Trang bìa và bảng lịch sử thay đổi

1. Đặt con trỏ ở đầu tài liệu, **Insert → Cover Page** (Chèn → Trang Bìa), chọn một mẫu đơn giản. Điền tên dự án, tên tài liệu, mã tài liệu.
2. Dưới heading **Thông tin tài liệu**, **Insert → Table** tạo bảng 5 cột:

| Phiên bản | Ngày | Người sửa | Nội dung thay đổi | Người duyệt |
|---|---|---|---|---|
| 0.1 | 23/12/2026 | Tên bạn | Tạo khung tài liệu | — |

Quy ước gợi ý: 0.x là bản nháp; 1.0 là bản được duyệt đầu tiên; 1.1, 1.2 là sửa nhỏ sau duyệt; 2.0 là thay đổi lớn.

## Bước 5. Mục lục tự động

1. Đặt con trỏ ngay sau trang bìa.
2. **References → Table of Contents** (Tham chiếu → Mục lục) → **Automatic Table 1**.
3. Mỗi khi thêm mục, bấm vào mục lục → **Update Table** → **Update entire table**.

## Bước 6. Bảng đặc tả trường có tiêu đề lặp lại

Bảng đặc tả màn hình thường dài nhiều trang. Cho dòng tiêu đề tự lặp lại ở đầu mỗi trang:

1. Tạo bảng 8 cột: #, Tên trường, Loại điều khiển, Kiểu/độ dài, Bắt buộc, Mặc định, Kiểm tra/quy tắc, Nguồn dữ liệu.
2. Chọn dòng tiêu đề → tab **Table Layout** (Bố trí) → **Repeat Header Rows** (Lặp lại hàng tiêu đề).
3. Ở tab **Table Design** (Thiết kế bảng), chọn một kiểu bảng đơn giản, tô nền xám cho dòng tiêu đề.

> [!TIP]
> Chọn dòng tiêu đề → chuột phải → **Table Properties → Row** → bỏ tích **Allow row to break across pages**, để một dòng dài không bị cắt đôi giữa hai trang.

## Bước 7. Chú thích hình, bảng và tham chiếu chéo

1. Chọn hình wireframe hoặc sơ đồ → **References → Insert Caption** (Chèn Chú thích) → Label: **Figure** (hoặc tạo nhãn mới **Hình** bằng **New Label**) → gõ "Màn hình nhập thông tin chuyển tiền".
2. Làm tương tự cho bảng với nhãn **Bảng**.
3. Khi cần nhắc tới hình trong văn bản: **References → Cross-reference** (Tham chiếu chéo) → chọn loại **Hình** → chọn hình → **Insert**. Số hình sẽ tự cập nhật khi bạn chèn thêm hình ở trước.
4. Muốn có danh mục hình: **References → Insert Table of Figures**.

## Bước 8. Đầu trang, chân trang có phiên bản và số trang

1. **Insert → Header** → **Blank**. Gõ: `[Tên dự án] – Tài liệu đặc tả chức năng`.
2. **Insert → Footer** → gõ `Phiên bản 0.1 | Mật – Lưu hành nội bộ`, rồi **Insert → Page Number → Current Position** → chọn dạng **Page X of Y**.
3. Tích **Different First Page** để trang bìa không có đầu, chân trang.

## Bước 9. Lưu thành template

1. Xóa nội dung mẫu, chỉ giữ khung, bảng trống và chữ hướng dẫn (có thể tô màu xám để người dùng biết cần thay).
2. **File → Save As** → chọn kiểu **Word Template (\*.dotx)** → đặt tên `Mau-FSD.dotx`.
3. Lần sau, mở file `.dotx` này sẽ tạo ra một tài liệu mới, file mẫu gốc không bị sửa.

## Bước 10. Điền thử và gửi duyệt

1. Tạo tài liệu mới từ mẫu, điền chức năng **FN-TRF-02** theo nội dung ở bài lý thuyết.
2. Trước khi gửi duyệt: **Review → Track Changes** (Xem lại → Theo dõi Thay đổi) để mọi sửa đổi của người duyệt đều được đánh dấu.
3. Người duyệt góp ý bằng **Review → New Comment**. Bạn trả lời ngay trong bình luận, sửa xong thì bấm **Resolve**.
4. Khi chốt: **Accept All Changes**, cập nhật bảng lịch sử thay đổi lên **1.0**, cập nhật mục lục, rồi **File → Export → Create PDF** để lưu bản đã duyệt.

## Làm tương đương trên Confluence

| Trên Word | Trên Confluence |
|---|---|
| Heading đánh số | Dùng Heading 1–3; số mục do cây trang và thứ tự heading thể hiện |
| Mục lục | Gõ `/table of contents` để chèn macro mục lục |
| Template `.dotx` | Lưu trang đã dựng thành template của space |
| Track Changes | **Page history** để so sánh phiên bản; bình luận tại chỗ để góp ý |
| Bảng lịch sử thay đổi | Vẫn nên giữ bảng ở đầu trang để ghi lý do thay đổi |

## Bài tập

- [ ] Hoàn thành `Mau-FSD.dotx` theo đủ 9 bước.
- [ ] Tạo tài liệu từ mẫu và điền đầy đủ chức năng FN-TRF-02, có ít nhất 2 hình và 3 bảng được chú thích, tham chiếu chéo.
- [ ] Nhờ một bạn bật Track Changes và góp ý; xử lý hết góp ý rồi nâng lên phiên bản 1.0.
- [ ] Xuất PDF để đưa vào portfolio.

## Nguồn tham khảo

- Microsoft Support: "Customize or create new styles", "Define new bullets, numbering, and multilevel lists", "Insert a table of contents", "Repeat a table header row on subsequent pages", "Add, format, or delete captions in Word", "Insert a cross-reference", "Track changes in Word", "Create a template", support.microsoft.com.
- ISO/IEC/IEEE 29148:2018, mục 9.6 (nội dung SRS).
