---
id: th-07
title: "Excel và Power BI: từ bảng giao dịch đến báo cáo đầu tiên"
type: thuc-hanh
stage: 1
order: 7
topic: Dữ liệu cho BA
level: Cơ bản
duration: 120 phút
tools: [Excel, Power BI]
sources: [Tool, W3S, BABOK]
tags: [Excel, PivotTable, XLOOKUP, Power BI, Power Query, DAX, dashboard, KPI]
summary: Làm sạch và tổng hợp dữ liệu giao dịch bằng Excel (Table, XLOOKUP, COUNTIFS, PivotTable), rồi nạp vào Power BI Desktop, tạo measure DAX và dựng trang báo cáo KPI kênh số.
---

## Bạn sẽ làm gì?

Dùng lại dữ liệu của bài [SQL cho BA](#/bai/th-06) để làm một báo cáo nhỏ trả lời câu hỏi: *Kênh eKYC đang hoạt động thế nào?* BABOK coi việc xác định số đo và KPI là một kỹ thuật của BA (10.28 *Metrics and KPIs*) [[BABOK]].

**Cần chuẩn bị**: Excel (Microsoft 365 để có hàm XLOOKUP), Power BI Desktop (miễn phí, chạy trên Windows) [[Tool]].

## Phần A: Excel

### Bước 1. Đưa dữ liệu vào Excel

1. Tạo 3 sheet: `khach_hang`, `tai_khoan`, `giao_dich`. Nhập (hoặc xuất từ SQL) dữ liệu của bài trước.
2. Ở mỗi sheet, chọn một ô trong dữ liệu → **Insert → Table** (Ctrl + T) → tích *My table has headers*.
3. Đặt tên bảng ở **Table Design → Table Name**: `tbKhach`, `tbTK`, `tbGD`.

> [!TIP]
> Dùng Table thay vì vùng ô thường: công thức tự kéo xuống dòng mới, PivotTable và Power BI nhận diện bảng dễ hơn.

### Bước 2. Ghép thông tin bằng XLOOKUP

Trong `tbGD`, thêm cột `cif` và `kenh_mo`:

```text
cif      = XLOOKUP([@so_tk], tbTK[so_tk], tbTK[cif], "Không tìm thấy")
kenh_mo  = XLOOKUP([@cif], tbKhach[cif], tbKhach[kenh_mo], "Không tìm thấy")
```

Nếu Excel của bạn không có XLOOKUP, dùng `INDEX` kết hợp `MATCH`, hoặc `VLOOKUP` với tham số cuối là `FALSE`.

### Bước 3. Đếm có điều kiện

Ở một sheet `tong_hop`:

```text
Số GD thất bại qua APP  = COUNTIFS(tbGD[kenh],"APP",tbGD[ket_qua],"THAT_BAI")
Tổng tiền chuyển đi TC  = SUMIFS(tbGD[so_tien],tbGD[loai_gd],"CHUYEN_DI",tbGD[ket_qua],"THANH_CONG")
Tỷ lệ thất bại APP      = số GD thất bại APP / COUNTIFS(tbGD[kenh],"APP")
```

### Bước 4. PivotTable

1. Chọn một ô trong `tbGD` → **Insert → PivotTable** → New Worksheet.
2. Kéo `kenh_mo` vào **Rows**, `ket_qua` vào **Columns**, `so_tien` vào **Values** (Sum).
3. Thêm `ngay_gd` vào **Filters** hoặc chèn **Slicer** để lọc theo ngày.

### Bước 5. Kiểm tra dữ liệu nhập

Chọn cột `ket_qua` → **Data → Data Validation** → *Allow: List* → nguồn `THANH_CONG,THAT_BAI`. Việc này mô phỏng đúng loại quy tắc dữ liệu BA hay viết trong SRS.

## Phần B: Power BI Desktop

### Bước 1. Lấy dữ liệu

1. Mở Power BI Desktop → **Home → Get data → Excel workbook** → chọn file Excel vừa làm.
2. Trong cửa sổ **Navigator**, tích 3 bảng `tbKhach`, `tbTK`, `tbGD`.
3. Chọn **Transform Data** để mở Power Query: kiểm tra kiểu dữ liệu (ngày là Date, số tiền là Decimal/Whole Number) → **Close & Apply** [[Tool]].

### Bước 2. Tạo quan hệ

1. Sang **Model view** (biểu tượng sơ đồ ở thanh bên trái).
2. Kéo `tbKhach[cif]` thả vào `tbTK[cif]`; kéo `tbTK[so_tk]` thả vào `tbGD[so_tk]`.
3. Kiểm tra quan hệ là **một – nhiều** (1 → *), chiều lọc từ bảng khách xuống bảng giao dịch.

Đây chính là mô hình sao (star schema) thu nhỏ: bảng giao dịch là bảng sự kiện, khách hàng và tài khoản là bảng chiều.

### Bước 3. Viết measure bằng DAX

Ở **Report view**, chọn bảng `tbGD` → **New measure**, tạo lần lượt:

```text
Tong GD = COUNTROWS(tbGD)

GD That bai = CALCULATE([Tong GD], tbGD[ket_qua] = "THAT_BAI")

Ty le that bai = DIVIDE([GD That bai], [Tong GD])

Tien chuyen di TC =
CALCULATE(SUM(tbGD[so_tien]), tbGD[loai_gd] = "CHUYEN_DI", tbGD[ket_qua] = "THANH_CONG")
```

Chọn measure **Ty le that bai** → định dạng **Percentage**.

> [!NOTE]
> Dùng `DIVIDE` thay cho phép chia `/` để tránh lỗi khi mẫu số bằng 0. Đây là khuyến nghị trong tài liệu DAX của Microsoft [[Tool]].

### Bước 4. Dựng trang báo cáo

Từ bảng **Visualizations**:

| Hình | Dữ liệu | Trả lời câu hỏi |
|---|---|---|
| **Card** × 3 | Tong GD, Ty le that bai, Tien chuyen di TC | Con số tổng quan |
| **Clustered column chart** | Trục X: `tbKhach[kenh_mo]`; Giá trị: Tong GD; Chú giải: `tbGD[ket_qua]` | Khách eKYC giao dịch nhiều hay ít hơn khách mở tại quầy? |
| **Line chart** | Trục X: `tbGD[ngay_gd]`; Giá trị: Tong GD | Xu hướng theo ngày |
| **Slicer** | `tbGD[kenh]` | Lọc APP / QUẦY |
| **Table** | ma_gd, ho_ten, so_tien, ket_qua | Xem chi tiết |

Đặt tiêu đề trang: *Hiệu quả kênh eKYC – tháng 3/2026*.

### Bước 5. Lưu và chia sẻ

- **File → Save**: lưu file `.pbix`.
- Đăng lên Power BI Service (**Home → Publish**) cần tài khoản cơ quan hoặc trường học; với gói miễn phí, bạn chụp màn hình hoặc **File → Export → Export to PDF** để đưa vào portfolio.

## Viết yêu cầu báo cáo từ bài này

Sau khi tự làm, hãy viết lại thành yêu cầu báo cáo cho đội BI, theo mẫu:

| Mục | Nội dung |
|---|---|
| Tên báo cáo | Hiệu quả kênh eKYC |
| Người dùng | Ban giám đốc khối Bán lẻ |
| Câu hỏi cần trả lời | Số giao dịch, tỷ lệ thất bại, so sánh khách eKYC với khách mở tại quầy |
| Chỉ số (định nghĩa chính xác) | Tỷ lệ thất bại = số GD có kết quả THAT_BAI / tổng số GD, trong kỳ lọc |
| Chiều phân tích | Kênh mở, kênh giao dịch, ngày, tỉnh |
| Nguồn dữ liệu | Bảng giao dịch core banking, bảng khách hàng |
| Tần suất làm mới | Hằng ngày, 7:00 sáng |
| Phân quyền | Chỉ khối Bán lẻ xem dữ liệu chi tiết từng khách |

## Bài tập

- [ ] Hoàn thành file Excel với Table, XLOOKUP, COUNTIFS và một PivotTable.
- [ ] Hoàn thành báo cáo Power BI một trang theo bảng ở Bước 4, xuất PDF.
- [ ] Thêm measure **Tien chuyen di TC theo kenh eKYC** và một biểu đồ so sánh.
- [ ] Viết yêu cầu báo cáo theo mẫu cho câu hỏi: *Có bao nhiêu khách mở tài khoản eKYC nhưng 30 ngày không giao dịch?*

## Nguồn tham khảo

- Microsoft Learn, *Get data in Power BI Desktop*, *Create measures in Power BI Desktop*, *DIVIDE function (DAX)*, learn.microsoft.com/power-bi.
- Microsoft Support, *XLOOKUP function*, *Overview of Excel tables*, *Create a PivotTable*, support.microsoft.com.
- W3Schools, *Excel Tutorial*, w3schools.com/excel.
- IIBA, *BABOK Guide v3*, kỹ thuật 10.28 (Metrics and KPIs).
