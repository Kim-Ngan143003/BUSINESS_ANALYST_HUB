---
id: th-12
title: "Truy vết yêu cầu: xuất dữ liệu Jira và dựng ma trận truy vết trên Excel"
type: thuc-hanh
stage: 2
order: 3
topic: Công cụ quản lý yêu cầu
level: Trung cấp
duration: 120 phút
tools: [Jira, Excel]
sources: [Tool, BABOK, ISO, —]
tags: [RTM, ma trận truy vết, traceability, xuất CSV, Excel, COUNTIFS, XLOOKUP, độ phủ kiểm thử, sổ yêu cầu]
summary: Dựng ma trận truy vết yêu cầu (RTM) từ yêu cầu kinh doanh tới story, màn hình và ca kiểm thử; xuất dữ liệu từ Jira ra Excel đúng cách, ghép bằng XLOOKUP, tính độ phủ, tìm yêu cầu bị bỏ sót; và cách giữ một sổ yêu cầu bằng Excel khi đơn vị chưa có công cụ.
---

## Bạn sẽ làm gì?

Lập **ma trận truy vết yêu cầu** (RTM) cho dự án eKYC, trả lời ba câu hỏi lãnh đạo và kiểm thử hay hỏi:

1. Mọi yêu cầu kinh doanh đã có story chưa?
2. Mọi story đã có ca kiểm thử chưa?
3. Một yêu cầu thay đổi thì ảnh hưởng tới những gì?

BABOK đặt việc truy vết trong task 5.1 *Trace Requirements*, gồm truy vết **ngược** (yêu cầu đến từ đâu) và **xuôi** (yêu cầu được thực hiện và kiểm thử ở đâu) [[BABOK]]. ISO/IEC/IEEE 29148 cũng coi khả năng truy vết là đặc tính cần có của bộ yêu cầu [[ISO]].

## Cấu trúc RTM

```mermaid
flowchart LR
  BR[Yêu cầu kinh doanh<br/>BR-01] --> ST1[Story<br/>EKYC-3]
  BR --> ST2[Story<br/>EKYC-4]
  ST1 --> SCR[Màn hình<br/>SCR-OTP-01]
  ST1 --> TC1[Ca kiểm thử<br/>TC-OTP-01..04]
  ST2 --> TC2[Ca kiểm thử<br/>TC-NFC-01..03]
  BRU[Quy tắc<br/>BRU-02] -.-> ST2
```

| Cột | Ví dụ |
|---|---|
| Mã yêu cầu KD | BR-01 |
| Mô tả ngắn | Mở tài khoản không cần ra quầy |
| Story (Jira) | EKYC-3, EKYC-4, EKYC-5 |
| Quy tắc liên quan | BRU-01, BRU-02 |
| Màn hình | SCR-OTP-01, SCR-NFC-01 |
| Ca kiểm thử | TC-OTP-01..04, TC-NFC-01..03 |
| Trạng thái story | Hoàn thành / Đang làm |
| Kết quả kiểm thử | Đạt / Lỗi / Chưa chạy |

## Bước 1. Chuẩn bị liên kết trên Jira

Truy vết chỉ đúng khi dữ liệu gốc đúng. Trên Jira:

1. Ghi mã yêu cầu kinh doanh vào trường **Nguồn yêu cầu** của mỗi story (bài [Jira nâng cao](#/bai/th-10)). Một story nhiều nguồn thì ghi cách nhau bằng dấu phẩy.
2. Nếu đội kiểm thử quản lý ca kiểm thử ngay trên Jira (bằng work type riêng hoặc ứng dụng quản lý kiểm thử như Xray, Zephyr), liên kết ca kiểm thử với story bằng liên kết work item [[Tool]].
3. Nếu ca kiểm thử nằm trong Excel riêng, mỗi ca kiểm thử phải ghi mã story nó kiểm tra.

## Bước 2. Xuất dữ liệu từ Jira

1. **Filters → View all work items**, chạy JQL: `project = EKYC AND type = Story`.
2. Chọn các cột cần (Key, Summary, Status, Nguồn yêu cầu, Fix versions) bằng nút chọn cột trên bảng kết quả.
3. **Export → Export CSV (current fields)** để chỉ lấy các cột đang hiện [[Tool]].

> [!WARNING]
> Atlassian lưu ý file CSV xuất ra có thể chứa nội dung bị bảng tính hiểu thành công thức; hãy cẩn thận khi mở file trong Excel hoặc Google Sheets, nhất là khi dữ liệu do nhiều người nhập [[Tool]]. Cách an toàn hơn là dùng **Data → From Text/CSV** trong Excel để nhập dữ liệu dạng văn bản thay vì bấm đúp mở file. Một lần xuất thông thường cũng có giới hạn số dòng; với space rất lớn, chia nhỏ theo bộ lọc.

## Bước 3. Dựng file Excel RTM

Tạo file `RTM-eKYC.xlsx` với 4 sheet, mỗi sheet là một **Table** (Ctrl + T):

| Sheet | Tên bảng | Cột chính (đặt tên không dấu cho dễ viết công thức) |
|---|---|---|
| `BR` | tbBR | Ma BR, Mo ta, Uu tien |
| `Story` | tbStory | Key, Summary, Status, Nguon (đã tách mỗi dòng một BR) |
| `TestCase` | tbTC | Ma TC, Story, Ket qua |
| `RTM` | tbRTM | Bảng tổng hợp |

**Tách story nhiều nguồn**: nếu một story có "BR-01, BR-02", dùng **Data → From Table/Range** để mở Power Query, chọn cột Nguồn → **Split Column → By Delimiter** (dấu phẩy) → **Advanced options → Split into Rows**. Kết quả mỗi dòng là một cặp story – BR.

## Bước 4. Công thức truy vết

Trong `tbBR`, thêm các cột:

```text
So story         = COUNTIFS(tbStory[Nguon], [@[Ma BR]])
Story hoan thanh = COUNTIFS(tbStory[Nguon], [@[Ma BR]], tbStory[Status], "Hoàn thành")
Danh sach story  = TEXTJOIN(", ", TRUE, FILTER(tbStory[Key], tbStory[Nguon]=[@[Ma BR]], ""))
Tinh trang       = IF([@[So story]]=0, "CHƯA CÓ STORY",
                   IF([@[Story hoan thanh]]=[@[So story]], "ĐÃ XONG", "ĐANG LÀM"))
```

Trong `tbStory`, thêm:

```text
So TC        = COUNTIFS(tbTC[Story], [@Key])
So TC dat    = COUNTIFS(tbTC[Story], [@Key], tbTC[Ket qua], "Đạt")
Do phu       = IF([@[So TC]]=0, "THIẾU KIỂM THỬ", [@[So TC dat]]/[@[So TC]])
```

`FILTER` và `TEXTJOIN` có trong Excel Microsoft 365. Bản cũ hơn có thể dùng PivotTable thay thế [[Tool]].

## Bước 5. Đọc kết quả

Dùng **Conditional Formatting** tô đỏ các ô "CHƯA CÓ STORY" và "THIẾU KIỂM THỬ". Sau đó, mỗi màu là một việc cần làm:

| Phát hiện | Nghĩa là | Việc của BA |
|---|---|---|
| BR không có story | Yêu cầu kinh doanh bị bỏ sót | Viết story hoặc xác nhận đã bỏ khỏi phạm vi (có quyết định) |
| Story không có nguồn | Có thể là phạm vi phình to | Hỏi PO story đến từ đâu, gắn nguồn hoặc đưa ra khỏi đợt |
| Story không có ca kiểm thử | Rủi ro lọt lỗi | Báo trưởng nhóm QA |
| Story xong nhưng ca kiểm thử lỗi | Chưa đạt Definition of Done | Không đánh dấu hoàn thành |

Thêm một **PivotTable** trên `tbBR` đếm theo cột Tình trạng để báo cáo cho lãnh đạo: bao nhiêu yêu cầu đã xong, đang làm, chưa có story.

## Bước 6. Phân tích tác động khi có thay đổi

Khi có CR sửa **BR-02**: lọc RTM theo BR-02, bạn thấy ngay các story, quy tắc, màn hình, ca kiểm thử bị ảnh hưởng. Dán danh sách này vào phiếu CR ở mục "Yêu cầu bị ảnh hưởng" (bài [Quản lý vòng đời yêu cầu](#/bai/lt-24)).

## Khi đơn vị chưa có Jira: sổ yêu cầu bằng Excel

Nhiều đơn vị nghiệp vụ trong ngân hàng vẫn quản lý yêu cầu bằng Excel. Nếu buộc phải dùng, giảm rủi ro bằng các quy ước sau [[—]]:

| Quy ước | Cách làm |
|---|---|
| Một file gốc duy nhất | Lưu trên SharePoint hoặc OneDrive dùng chung, không gửi file qua email |
| Mã không đổi | Không đánh lại số khi xóa dòng; dòng bị bỏ đổi trạng thái thành "Hủy" |
| Giá trị chuẩn | Data Validation cho các cột Trạng thái, Ưu tiên, Loại |
| Lịch sử | Sheet riêng ghi thay đổi: ngày, mã, nội dung, mã CR, người sửa; bật Version History của SharePoint |
| Khóa cột | Review → Protect Sheet, chỉ mở các cột được phép sửa |

Cột tối thiểu của sổ yêu cầu: Mã, Tiêu đề, Mô tả, Loại, Nguồn, Lý do, Ưu tiên, Người sở hữu, Trạng thái, Phiên bản, Ngày cập nhật, Ghi chú.

## Bài tập

- [ ] Xuất danh sách story của space eKYC ra CSV, nhập vào Excel bằng Data → From Text/CSV.
- [ ] Dựng file RTM 4 sheet, dùng Power Query tách story nhiều nguồn.
- [ ] Tạo dữ liệu giả cho 15 ca kiểm thử, viết đủ công thức ở Bước 4.
- [ ] Cố ý để 1 BR không có story và 1 story không có ca kiểm thử, kiểm tra RTM có bắt được không.
- [ ] Làm PivotTable báo cáo tình trạng yêu cầu và chụp màn hình cho portfolio.

## Nguồn tham khảo

- IIBA, *BABOK Guide v3*, task 5.1 (Trace Requirements), 5.4 (Assess Requirements Changes).
- ISO/IEC/IEEE 29148:2018, mục 5.2 (đặc tính của bộ yêu cầu).
- Atlassian Support: "Export search results", "Export work items from Jira Cloud in CSV format", support.atlassian.com.
- Microsoft Support: "COUNTIFS function", "FILTER function", "TEXTJOIN function", "Split a column of text (Power Query)", "Import or export text (.txt or .csv) files", support.microsoft.com.
