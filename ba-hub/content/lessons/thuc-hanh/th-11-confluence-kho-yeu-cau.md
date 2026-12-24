---
id: th-11
title: "Confluence nâng cao: kho tài liệu yêu cầu có mục lục tự động, nhật ký quyết định, review"
type: thuc-hanh
stage: 2
order: 2
topic: Công cụ quản lý yêu cầu
level: Trung cấp
duration: 120 phút
tools: [Confluence, Jira]
sources: [Tool, BABOK]
tags: [Confluence, page properties, page properties report, template, label, decision log, Jira macro, page history]
summary: Biến space Confluence thành kho yêu cầu có tổ chức: tự làm template trang yêu cầu, dùng Page Properties và Page Properties Report để có bảng tổng hợp tự cập nhật, nhúng danh sách Jira bằng JQL, ghi nhật ký quyết định và biên bản họp, review bằng bình luận, so sánh phiên bản và xuất tài liệu.
---

## Bạn sẽ làm gì?

Nâng cấp space **eKYC Onboarding** ở bài [Confluence nhập môn](#/bai/th-04) thành một **kho tài liệu yêu cầu** mà ai vào cũng tìm được ngay: yêu cầu nào đang ở trạng thái gì, ai sở hữu, quyết định nào đã chốt và vì sao.

## Bước 1. Tự làm template trang yêu cầu

Thay vì mỗi người viết một kiểu, làm một mẫu dùng chung cho space.

1. Vào **Space settings** → mục **Templates** (Mẫu) → **Create template** [[Tool]].
2. Đặt tên **Đặc tả tính năng – eKYC**.
3. Dựng nội dung theo khung đặc tả chức năng ở bài [Xây dựng tài liệu FSD](#/bai/lt-14): Thông tin chung, Người dùng và điều kiện, Luồng xử lý, Quy tắc áp dụng, Đặc tả màn hình, Thông báo, Dữ liệu và trạng thái, Giao tiếp hệ thống, Câu hỏi mở.
4. Ở đầu template, chèn **bảng thuộc tính** như Bước 2 dưới đây.
5. Lưu. Từ giờ, khi tạo trang mới trong space, chọn template này.

## Bước 2. Page Properties: thuộc tính cho mỗi trang

Macro **Page Properties** chứa một bảng hai cột; macro **Page Properties Report** ở trang khác sẽ gom các bảng đó từ nhiều trang thành một bảng tổng hợp, lọc theo nhãn trang [[Tool]]. Mẫu *Product Requirements* có sẵn của Confluence cũng dùng đúng cơ chế này.

Trên trang yêu cầu (hoặc trong template):

1. Gõ `/page properties` để chèn macro **Page Properties**.
2. Trong macro, tạo bảng 2 cột. Cột trái là tên thuộc tính, áp kiểu **Heading column** (cột tiêu đề) cho cột này [[Tool]]:

| Thuộc tính | Giá trị |
|---|---|
| Mã tính năng | FN-TRF-02 |
| Trạng thái tài liệu | ĐANG REVIEW (dùng `/status` để chèn nhãn màu) |
| Người sở hữu nghiệp vụ | @tên người |
| BA phụ trách | @tên bạn |
| Ưu tiên | Must |
| Đợt phát hành | eKYC 1.0 |
| Epic Jira | (dán link EKYC-1) |
| Ngày duyệt | — |

3. Gắn **nhãn** cho trang: `yeu-cau-ekyc`. Report sẽ tìm trang theo nhãn này [[Tool]].

## Bước 3. Page Properties Report: mục lục tự cập nhật

1. Mở trang **04. Yêu cầu sản phẩm** (trang cha).
2. Gõ `/page properties report` để chèn macro.
3. Ở phần cấu hình, nhập nhãn `yeu-cau-ekyc`; chọn các cột muốn hiện (Mã tính năng, Trạng thái tài liệu, Người sở hữu nghiệp vụ, Ưu tiên).
4. Lưu trang.

Kết quả là một bảng liệt kê mọi trang yêu cầu, **tự cập nhật** khi ai đó đổi trạng thái hay thêm trang mới có cùng nhãn. Đây là "sổ đăng ký yêu cầu" của dự án, không cần ai nhập tay.

> [!TIP]
> Mỗi Page Properties Report chỉ nhận một nhãn (và một ID nếu dùng) [[Tool]]. Muốn có nhiều bảng tổng hợp khác nhau (yêu cầu, quyết định, rủi ro), dùng nhãn khác nhau cho từng loại.

## Bước 4. Nhúng danh sách Jira bằng JQL

Trên trang tổng quan của epic, cho mọi người thấy tiến độ mà không phải mở Jira:

1. Gõ `/jira` để chèn macro Jira.
2. Dán câu JQL, ví dụ: `project = EKYC AND parent = EKYC-1 ORDER BY rank`.
3. Chọn hiển thị dạng **bảng**, chọn cột: Key, Summary, Status, Ưu tiên MoSCoW, Assignee.

Bảng này lấy dữ liệu trực tiếp từ Jira, nên luôn khớp với trạng thái thật (bài [Jira nâng cao](#/bai/th-10)).

## Bước 5. Nhật ký quyết định

Quyết định quan trọng (chọn phương án, chốt quy tắc, chấp thuận CR) cần được ghi lại, vì BABOK coi việc ghi nhận phê duyệt và quyết định là một phần của task 5.5 *Approve Requirements* [[BABOK]].

1. Tạo trang con của **07. Câu hỏi mở và quyết định** bằng mẫu **Decision** (Quyết định) có sẵn [[Tool]].
2. Điền: nội dung cần quyết định, các phương án, quyết định cuối cùng, người quyết định, ngày, lý do.
3. Gắn nhãn `quyet-dinh-ekyc`.
4. Trên trang **07**, chèn **Page Properties Report** với nhãn `quyet-dinh-ekyc` để có bảng tổng hợp mọi quyết định.

| Quyết định | Trạng thái | Người quyết định | Ngày |
|---|---|---|---|
| Cho thử lại đối chiếu khuôn mặt tối đa 3 lần | ĐÃ CHỐT | Giám đốc Khối Bán lẻ | 12/01/2027 |
| Không hỗ trợ khách nước ngoài ở đợt 1.0 | ĐÃ CHỐT | Sponsor | 12/01/2027 |
| Phí có tính vào hạn mức không | ĐANG MỞ | Khối Bán lẻ | — |

## Bước 6. Biên bản họp

1. Tạo trang trong **06. Biên bản làm việc** bằng mẫu **Meeting notes** (Biên bản họp) [[Tool]].
2. Điền ngày, người tham dự (@nhắc tên), mục tiêu, nội dung thảo luận.
3. Phần **Action items** dùng danh sách việc (gõ `[]`), @ giao cho người cụ thể, gõ ngày hạn. Người được giao sẽ nhận thông báo.
4. Nếu buổi họp có quyết định, tạo trang Decision ở Bước 5 và dán link vào biên bản.

## Bước 7. Review và theo dõi thay đổi

- **Bình luận tại chỗ**: bôi đen câu → **Comment**. Trả lời ngay trong luồng bình luận; xử lý xong thì **Resolve**.
- **So sánh phiên bản**: **•••** → **Page history** → chọn hai phiên bản → **Compare** để thấy chính xác chỗ đã sửa [[Tool]].
- **Theo dõi trang**: **Watch** để nhận thông báo khi trang thay đổi.
- **Hạn chế quyền**: biểu tượng **ổ khóa** trên trang để giới hạn ai được xem hoặc sửa, ví dụ khóa sửa trang đã duyệt.

> [!WARNING]
> Confluence lưu mọi phiên bản, nhưng **không thay cho quy trình CR**. Trang đã duyệt chỉ nên sửa khi có CR được chấp thuận; ghi mã CR vào bảng lịch sử thay đổi ở đầu trang (bài [Quản lý vòng đời yêu cầu](#/bai/lt-24)).

## Bước 8. Xuất tài liệu để trình ký

Nhiều ngân hàng vẫn cần bản Word hoặc PDF có chữ ký. Trên trang: **•••** → **Export** → **Export to PDF** hoặc **Export to Word** [[Tool]]. Kiểm tra lại bố cục bảng và hình trước khi gửi, vì một số macro hiển thị khác khi xuất ra file.

## Bài tập

- [ ] Tạo template *Đặc tả tính năng – eKYC*, dùng nó tạo 3 trang yêu cầu.
- [ ] Gắn Page Properties và nhãn cho 3 trang, dựng Page Properties Report trên trang cha.
- [ ] Nhúng bảng Jira theo JQL vào trang epic.
- [ ] Ghi 3 quyết định bằng mẫu Decision và dựng bảng tổng hợp quyết định.
- [ ] Viết một biên bản họp có ít nhất 2 action item được giao cho người cụ thể.
- [ ] So sánh hai phiên bản của một trang và chụp màn hình phần khác biệt.

## Nguồn tham khảo

- Atlassian: "Page Properties Macro", "Page Properties Report Macro", "Product Requirements Blueprint", "Decisions Blueprint", "Meeting Notes Blueprint", "Page history and page comparison views", "Export content to Word, PDF, HTML and XML", confluence.atlassian.com; tài liệu Confluence Cloud, support.atlassian.com/confluence-cloud.
- IIBA, *BABOK Guide v3*, task 4.4 (Communicate Business Analysis Information), 5.5 (Approve Requirements).
