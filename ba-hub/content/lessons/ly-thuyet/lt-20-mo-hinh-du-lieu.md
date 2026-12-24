---
id: lt-20
title: "Mô hình hóa dữ liệu cho BA: ERD, từ điển dữ liệu, ma trận CRUD"
type: ly-thuyet
stage: 2
order: 4
topic: Dữ liệu cho BA
level: Trung cấp
duration: 70 phút
tools: [Draw.io, Excel, SQL]
sources: [BABOK, ISO, —]
tags: [ERD, mô hình dữ liệu, thực thể, quan hệ, bản số, data dictionary, CRUD, chất lượng dữ liệu]
summary: Ba mức mô hình dữ liệu, cách đọc và vẽ ERD với thực thể, thuộc tính, quan hệ và bản số, viết từ điển dữ liệu, lập ma trận CRUD giữa chức năng và dữ liệu, và các đặc tính chất lượng dữ liệu theo ISO/IEC 25012.
---

## Mục tiêu bài học

- Phân biệt mô hình dữ liệu mức khái niệm, logic và vật lý; biết BA làm ở mức nào.
- Đọc và vẽ ERD đúng bản số quan hệ.
- Viết từ điển dữ liệu cho một thực thể.
- Lập ma trận CRUD để phát hiện chức năng và dữ liệu bị thiếu.

## Vì sao BA cần mô hình dữ liệu?

JD ngân hàng thường ghi "phân tích yêu cầu chức năng, phi chức năng, **dữ liệu**". Rất nhiều lỗi nghiệp vụ thực ra là lỗi dữ liệu: một khách có hai mã CIF, một khoản vay không biết thuộc chi nhánh nào, một trường "trạng thái" mỗi hệ thống hiểu một kiểu. BABOK mô tả kỹ thuật 10.15 *Data Modelling* để thể hiện các khái niệm dữ liệu và quan hệ giữa chúng [[BABOK]].

## Ba mức mô hình

| Mức | Thể hiện | Người làm chính | Ví dụ |
|---|---|---|---|
| Khái niệm (conceptual) | Các khái niệm nghiệp vụ và quan hệ, chưa cần thuộc tính chi tiết | BA cùng nghiệp vụ | "Khách hàng có nhiều Tài khoản" |
| Logic (logical) | Thực thể, thuộc tính, khóa, bản số; chưa phụ thuộc hệ quản trị CSDL | BA, kiến trúc dữ liệu | Tài khoản(số TK, loại, số dư, trạng thái, CIF) |
| Vật lý (physical) | Bảng, cột, kiểu dữ liệu, chỉ mục trên một hệ quản trị cụ thể | Đội kỹ thuật, DBA | `tai_khoan.so_du NUMERIC(18,2)` |

BA thường làm ở mức **khái niệm và logic** [[BABOK]]. Mức vật lý là việc của đội kỹ thuật, nhưng BA cần đọc hiểu để kiểm tra và viết SQL (bài [SQL cho BA](#/bai/th-06)).

## Thành phần của ERD

| Thành phần | Nghĩa | Ví dụ |
|---|---|---|
| Thực thể (entity) | Một "thứ" tổ chức cần lưu thông tin | Khách hàng, Tài khoản, Giao dịch |
| Thuộc tính (attribute) | Thông tin của thực thể | Họ tên, Ngày sinh, Số CCCD |
| Khóa chính | Thuộc tính xác định duy nhất một bản ghi | Mã CIF |
| Khóa ngoại | Thuộc tính trỏ tới thực thể khác | Tài khoản.CIF trỏ tới Khách hàng |
| Quan hệ | Liên kết giữa hai thực thể | Khách hàng **sở hữu** Tài khoản |
| Bản số (cardinality) | Bao nhiêu bản ghi bên này ứng với bên kia | Một khách có 0..n tài khoản; một tài khoản thuộc đúng 1 khách |

Ký hiệu chân chim (crow's foot) là cách vẽ bản số phổ biến nhất [[—]]:

| Ký hiệu ở đầu đường | Đọc là |
|---|---|
| `||` | Đúng một |
| `o|` | Không hoặc một |
| `|{` | Một hoặc nhiều |
| `o{` | Không hoặc nhiều |

## Ví dụ: ERD ngân hàng bán lẻ thu gọn

```mermaid
erDiagram
  KHACH_HANG ||--o{ TAI_KHOAN : "sở hữu"
  KHACH_HANG ||--o{ THE : "đứng tên"
  TAI_KHOAN ||--o{ THE : "liên kết"
  TAI_KHOAN ||--o{ GIAO_DICH : "phát sinh"
  KHACH_HANG ||--o{ KHOAN_VAY : "vay"
  KHOAN_VAY ||--|{ LICH_TRA_NO : "có"
  KHOAN_VAY }o--o{ TAI_SAN_BAO_DAM : "được bảo đảm bởi"
  CHI_NHANH ||--o{ KHACH_HANG : "quản lý"
  KHACH_HANG {
    string cif PK
    string ho_ten
    date ngay_sinh
    string so_giay_to
    string ma_chi_nhanh FK
  }
  TAI_KHOAN {
    string so_tk PK
    string cif FK
    string loai
    decimal so_du
    string trang_thai
  }
  GIAO_DICH {
    string ma_gd PK
    string so_tk FK
    datetime thoi_diem
    decimal so_tien
    string ket_qua
  }
```

Đọc vài quan hệ:

- Một khách hàng sở hữu **không hoặc nhiều** tài khoản; mỗi tài khoản thuộc **đúng một** khách hàng.
- Một khoản vay có **một hoặc nhiều** kỳ trả nợ.
- Khoản vay và tài sản bảo đảm là quan hệ **nhiều – nhiều**: một tài sản có thể bảo đảm cho nhiều khoản vay, một khoản vay có thể có nhiều tài sản. Ở mức logic, quan hệ này thường được tách bằng một thực thể trung gian (ví dụ Hợp đồng bảo đảm).

> [!TIP]
> Câu hỏi hay nhất khi vẽ ERD với nghiệp vụ là **"luôn luôn hay có thể?"**: "Một tài khoản **luôn luôn** có đúng một chủ sở hữu, hay **có thể** có đồng sở hữu?" Câu trả lời quyết định bản số và thường lộ ra quy tắc nghiệp vụ mới.

## Từ điển dữ liệu

Từ điển dữ liệu định nghĩa từng phần tử dữ liệu một cách chuẩn, để mọi người và mọi hệ thống hiểu giống nhau. BABOK mô tả ở kỹ thuật 10.12 *Data Dictionary* [[BABOK]].

| Tên | Tên nghiệp vụ | Định nghĩa | Kiểu, độ dài | Giá trị hợp lệ | Bắt buộc | Nguồn | Chủ sở hữu |
|---|---|---|---|---|---|---|---|
| trang_thai | Trạng thái tài khoản | Tình trạng cho phép giao dịch của tài khoản | Mã, 2 ký tự | HD: hoạt động; KT: khóa tạm; DG: đóng | Có | Core banking | Khối Vận hành |
| so_du | Số dư | Số tiền ghi có trên tài khoản tại thời điểm truy vấn | Số, 2 chữ số thập phân | ≥ 0 với tài khoản thanh toán thường | Có | Core banking | Khối Tài chính |
| so_du_kha_dung | Số dư khả dụng | Số dư trừ đi số tiền đang bị phong tỏa hoặc tạm giữ | Số | — | Có | Tính toán | Khối Vận hành |

> [!WARNING]
> "Số dư" và "số dư khả dụng" là ví dụ điển hình của hai khái niệm dễ bị dùng lẫn. Mỗi lần một yêu cầu nhắc tới "số dư", hỏi lại là số dư nào.

## Ma trận CRUD

Ma trận CRUD đặt **chức năng** ở hàng, **thực thể dữ liệu** ở cột, và ghi chức năng đó Tạo (C), Đọc (R), Sửa (U), Xóa (D) thực thể nào. Đây là công cụ thông dụng [[—]] để kiểm tra chéo giữa chức năng và dữ liệu.

| Chức năng \ Thực thể | Khách hàng | Tài khoản | Giao dịch | Thẻ |
|---|---|---|---|---|
| Mở tài khoản eKYC | C | C | — | — |
| Chuyển tiền | R | R U | C | — |
| Khóa thẻ tạm thời | R | — | — | U |
| Tra cứu lịch sử | R | R | R | — |
| Đóng tài khoản | R | U | R | U |

Cách dùng:

- **Cột không có C**: dữ liệu đó được tạo ở đâu? Có thể thiếu chức năng, hoặc dữ liệu đến từ hệ thống khác (phải ghi rõ giao tiếp).
- **Cột không có R**: lưu dữ liệu mà không ai đọc? Có thể thiếu báo cáo hoặc màn hình tra cứu.
- **Không có D**: ngân hàng thường không xóa cứng mà đổi trạng thái; ghi rõ chính sách lưu trữ.

## Chất lượng dữ liệu

ISO/IEC 25012 đưa ra mô hình chất lượng dữ liệu với 15 đặc tính [[ISO]]. Bốn dòng đầu của bảng dưới là các đặc tính BA hay gặp nhất khi viết yêu cầu; dòng cuối (tính duy nhất) không phải một đặc tính riêng trong 25012 nhưng rất hay gặp trong thực tế [[—]]:

| Đặc tính | Câu hỏi | Ví dụ yêu cầu |
|---|---|---|
| Chính xác (accuracy) | Dữ liệu có đúng với thực tế? | Họ tên lấy từ chip CCCD, không cho sửa tay |
| Đầy đủ (completeness) | Có thiếu giá trị bắt buộc? | Không cho lưu khách hàng thiếu số giấy tờ tùy thân |
| Nhất quán (consistency) | Các nơi lưu có khớp nhau? | Trạng thái tài khoản ở app và core phải khớp sau tối đa 5 giây |
| Kịp thời (currentness) | Dữ liệu có đủ mới? | Báo cáo dư nợ cập nhật trước 7:00 hằng ngày |
| Duy nhất | Có bị trùng bản ghi? | Một số giấy tờ tùy thân chỉ ứng với một CIF |

## Bài tập

- [ ] Vẽ ERD mức logic cho phân hệ **Quản lý giường bệnh** (Khoa, Phòng, Giường, Bệnh nhân, Đợt điều trị, Lịch sử chuyển giường), ghi đủ bản số.
- [ ] Viết từ điển dữ liệu cho thực thể Giường, ít nhất 6 thuộc tính.
- [ ] Lập ma trận CRUD cho 6 chức năng của phân hệ đó và chỉ ra chỗ thiếu.

## Nguồn tham khảo

- IIBA, *BABOK Guide v3*, kỹ thuật 10.12 (Data Dictionary), 10.13 (Data Flow Diagrams), 10.15 (Data Modelling).
- ISO/IEC 25012:2008, *Software engineering — SQuaRE — Data quality model*.
- Peter Chen, "The Entity-Relationship Model — Toward a Unified View of Data", *ACM TODS*, 1976.
